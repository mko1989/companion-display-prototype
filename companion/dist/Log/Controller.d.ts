import winston from 'winston';
import { SyslogTransportOptions } from 'winston-syslog';
import type { ClientLogLine, ClientLogUpdate } from '@companion-app/shared/Model/LogLine.js';
import type { AppInfo } from '../Registry.js';
export type Logger = winston.Logger;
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
declare class LogController {
    #private;
    /**
     * Create a new logger
     */
    constructor();
    /**
     * Get the log level
     */
    getLogLevel(): string;
    /**
     * Set the log level to output
     */
    setLogLevel(level: string): void;
    /**
     * Create a child logger
     */
    createLogger(source: string): Logger;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<ClientLogUpdate, void, any>;
            meta: object;
        }>;
        clear: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
    }>>;
    debounceSendLines: import("debounce-fn").DebouncedFunction<[], void | undefined>;
    /**
     * Get all of the log entries
     * @param clone - <code>true</code> if a clone is needed instead of a reference
     * @return the log entries
     * @access public
     */
    getAllLines(clone?: boolean): ClientLogLine[];
    /**
     * Initialize send messages to syslog host
     */
    addSyslogHost(options: SyslogTransportOptions): void;
    /**
     * Initialize Sentry and UI logging
     */
    init(appInfo: AppInfo): void;
}
declare const logger: LogController;
export default logger;
