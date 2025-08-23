/**
 * Warning: this file needs to not reference any 'real' code in the codebase, or we end up with import cycle issues
 */
import { cloneDeep } from 'lodash-es';
import stripAnsi from 'strip-ansi';
import fs from 'fs-extra';
import winston from 'winston';
import Transport from 'winston-transport';
import { Syslog } from 'winston-syslog';
import supportsColor from 'supports-color';
import { LogColors } from './Colors.js';
import { init, addBreadcrumb, getCurrentScope, rewriteFramesIntegration } from '@sentry/node';
import debounceFn from 'debounce-fn';
import { publicProcedure, router, toIterable } from '../UI/TRPC.js';
import EventEmitter from 'node:events';
const SentrySeverity = {
    debug: 'debug',
    info: 'info',
    warn: 'warning',
    error: 'error',
};
class ToMemoryTransport extends Transport {
    #addToHistory;
    constructor(opts, addToHistory) {
        super(opts);
        this.#addToHistory = addToHistory;
    }
    log(info, callback) {
        this.#addToHistory(info);
        callback();
    }
}
/**
 * Logger for messages to send to the user in the UI
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 1.0.12
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
class LogController {
    /**
     * The Sentry <code>addBreadcrumb</code> function, if initialized
     */
    #addBreadcrumb = null;
    #history = [];
    #winston;
    #logger;
    #events = new EventEmitter();
    /**
     * Create a new logger
     */
    constructor() {
        this.#events.setMaxListeners(0);
        /**
         * Select a colour for a log namespace
         */
        function selectColor(namespace) {
            let hash = 0;
            for (let i = 0; i < namespace.length; i++) {
                hash = (hash << 5) - hash + namespace.charCodeAt(i);
                hash |= 0; // Convert to 32bit integer
            }
            return LogColors[Math.abs(hash) % LogColors.length];
        }
        if (process.env.VITEST_WORKER_ID) {
            // Use a simpler log setup in tests
            this.#winston = winston.createLogger({
                level: 'silly',
                transports: [
                    new winston.transports.Console({
                        format: winston.format.simple(),
                    }),
                ],
            });
        }
        else {
            const consoleFormat = [
                winston.format.timestamp(),
                winston.format.printf(({ level, message, timestamp, source }) => {
                    const color = selectColor(String(source));
                    const colorCode = '\u001B[3' + (color < 8 ? color : '8;5;' + color);
                    const prefix = `${colorCode};1m${source}\u001B[0m`;
                    return `${timestamp} ${level} ${prefix} ${message} `;
                }),
            ];
            if (supportsColor.stdout)
                consoleFormat.unshift(winston.format.colorize());
            this.#winston = winston.createLogger({
                level: 'info',
                transports: [
                    new winston.transports.Console({
                        format: winston.format.combine(...consoleFormat),
                    }),
                    new ToMemoryTransport({
                        level: 'debug',
                        format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
                    }, this.#addToHistory.bind(this)),
                ],
            });
        }
        this.#logger = this.createLogger('Log/Controller');
    }
    /**
     * Get the log level
     */
    getLogLevel() {
        return this.#winston.level;
    }
    /**
     * Set the log level to output
     */
    setLogLevel(level) {
        this.#winston.level = level;
    }
    /**
     * Create a child logger
     */
    createLogger(source) {
        return this.#winston.child({ source });
    }
    createTrpcRouter() {
        const self = this;
        return router({
            watch: publicProcedure.subscription(async function* ({ signal }) {
                const changes = toIterable(self.#events, 'update', signal);
                yield { type: 'lines', lines: self.#history };
                for await (const [change] of changes) {
                    yield change;
                }
            }),
            clear: publicProcedure.mutation(() => {
                this.#history = [];
                if (this.#events.listenerCount('update') > 0) {
                    this.#events.emit('update', { type: 'clear' });
                    this.#events.emit('update', {
                        type: 'lines',
                        lines: [
                            {
                                time: Date.now(),
                                source: 'log',
                                level: 'info',
                                message: 'Log cleared',
                            },
                        ],
                    });
                }
            }),
        });
    }
    #pendingLines = [];
    debounceSendLines = debounceFn(() => {
        if (this.#events.listenerCount('update') > 0) {
            this.#events.emit('update', {
                type: 'lines',
                lines: this.#pendingLines,
            });
        }
        this.#pendingLines = [];
    }, {
        maxWait: 250,
        wait: 50,
        after: true,
    });
    /**
     * Add a line logged to winston to the log history
     */
    #addToHistory(line) {
        const uiLine = {
            time: line.timestamp,
            source: stripAnsi(line.source),
            level: line.level,
            message: stripAnsi(line.message),
        };
        this.#pendingLines.push(uiLine);
        this.debounceSendLines();
        this.#history.push(uiLine);
        if (this.#history.length > 5000) {
            this.#history.shift();
        }
        if (typeof this.#addBreadcrumb === 'function') {
            this.#addBreadcrumb({
                category: 'source',
                // @ts-expect-error Can't use string as index
                level: SentrySeverity[line.level] || SentrySeverity.debug,
                message: `${line.source}: ${line.message}`,
            });
        }
    }
    /**
     * Get all of the log entries
     * @param clone - <code>true</code> if a clone is needed instead of a reference
     * @return the log entries
     * @access public
     */
    getAllLines(clone = false) {
        this.#logger.silly(`get all`);
        if (clone) {
            return cloneDeep(this.#history);
        }
        else {
            return this.#history;
        }
    }
    /**
     * Initialize send messages to syslog host
     */
    addSyslogHost(options) {
        try {
            options.app_name = 'Companion';
            this.#logger.add(new Syslog(options));
            this.#logger.debug(`Syslog transport initialized. Options: ${JSON.stringify(options)}`);
        }
        catch (e) {
            this.#logger.error(`Failied to initialise syslog transport ${e}`);
        }
    }
    /**
     * Initialize Sentry and UI logging
     */
    init(appInfo) {
        // Allow the DSN to be provided as an env variable
        let sentryDsn = process.env.SENTRY_DSN;
        if (!sentryDsn) {
            try {
                sentryDsn = fs
                    .readFileSync(new URL('../../../SENTRY', import.meta.url))
                    .toString()
                    .trim();
            }
            catch (_e) {
                this.#logger.info('Sentry DSN not located');
            }
        }
        if (sentryDsn && sentryDsn.substring(0, 8) == 'https://') {
            try {
                init({
                    dsn: sentryDsn,
                    release: `companion@${appInfo.appBuild || appInfo.appVersion}`,
                    beforeSend(event) {
                        if (event.exception) {
                            console.log('sentry', 'error', JSON.stringify(event.exception, undefined, 4));
                        }
                        return event;
                    },
                    integrations: [rewriteFramesIntegration()],
                });
                const scope = getCurrentScope();
                scope.setUser({ id: appInfo.machineId });
                scope.setExtra('build', appInfo.appBuild);
            }
            catch (e) {
                this.#logger.info(`Failed to setup sentry reporting: ${e}`);
            }
            this.#addBreadcrumb = addBreadcrumb;
            this.#logger.info(`Sentry error reporting configured`);
        }
        else {
            this.#logger.info('Sentry error reporting is disabled');
        }
    }
}
// Get this thing started right away!
// This shouldn't happen here, but some sequencing things with the imports means it does for now
const logger = new LogController();
export default logger;
//# sourceMappingURL=Controller.js.map