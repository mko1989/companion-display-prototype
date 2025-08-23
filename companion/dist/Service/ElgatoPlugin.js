import LogController from '../Log/Controller.js';
import { ServiceBase } from './Base.js';
import { WebSocketServer } from 'ws';
import { oldBankIndexToXY } from '@companion-app/shared/ControlId.js';
import { EventEmitter } from 'events';
import { ImageWriteQueue } from '../Resources/ImageWriteQueue.js';
import imageRs from '@julusian/image-rs';
import { transformButtonImage } from '../Resources/Util.js';
/**
 * Class providing the Elgato Plugin service.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 1.3.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export class ServiceElgatoPlugin extends ServiceBase {
    #serviceApi;
    #surfaceController;
    #server;
    #clients = [];
    constructor(serviceApi, surfaceController, userconfig) {
        super(userconfig, 'Service/ElgatoPlugin', 'elgato_plugin_enable', null);
        this.#serviceApi = serviceApi;
        this.#surfaceController = surfaceController;
        this.port = 28492;
        this.#surfaceController.on('surface_page', (surfaceId, newPageId) => {
            for (const client of this.#clients) {
                if (surfaceId === client.id) {
                    client.currentPageId = newPageId;
                    this.#redrawAllDynamicButtons();
                }
            }
        });
        this.init();
    }
    onButtonDrawn(location, render) {
        for (const client of this.#clients) {
            const currentPageNumber = this.#serviceApi.getPageNumberForId(client.currentPageId);
            // Send dynamic page
            if (location.pageNumber === currentPageNumber) {
                this.#handleButtonDrawn({
                    ...location,
                    pageNumber: null,
                }, render);
            }
            // Send specific page
            this.#handleButtonDrawn(location, render);
        }
    }
    /**
     * Close the socket before deleting it
     */
    close() {
        if (this.#server) {
            this.logger.info('Shutting down');
            for (const client of this.#server.clients) {
                client.terminate();
            }
            this.#server.close();
            this.#server = undefined;
        }
    }
    #handleButtonDrawn(location, render) {
        if (location.pageNumber !== null)
            location.pageNumber = Number(location.pageNumber);
        for (const client of this.#clients) {
            if (!client.buttonListeners)
                continue;
            const id = `${location.pageNumber}_${location.column}_${location.row}`;
            if (client.buttonListeners.has(id)) {
                client.fillImage(id, {
                    page: location.pageNumber,
                    column: location.column,
                    row: location.row,
                }, render);
            }
            // Backwards compatible mode
            const cols = 8;
            const rows = 4;
            if (location.column >= 0 && location.row >= 0 && location.column < cols && location.row < rows) {
                const bank = location.column + location.row * cols;
                const id = `${location.pageNumber}_${bank}`;
                if (client.buttonListeners.has(id)) {
                    client.fillImage(id, {
                        page: location.pageNumber,
                        bank: bank,
                        keyIndex: bank,
                    }, render);
                }
            }
        }
    }
    #redrawAllDynamicButtons() {
        for (const client of this.#clients) {
            if (!client.supportsCoordinates)
                continue;
            const currentPageNumber = this.#serviceApi.getPageNumberForId(client.currentPageId);
            for (const listenerId of client.buttonListeners) {
                if (!listenerId.startsWith('null_'))
                    continue;
                const [_page, column, row] = listenerId.split('_').map((i) => Number(i));
                if (isNaN(column) || isNaN(row))
                    continue;
                this.#handleButtonDrawn({
                    pageNumber: null,
                    column: column,
                    row: row,
                }, this.#serviceApi.getCachedRenderOrGeneratePlaceholder({
                    pageNumber: currentPageNumber ?? 0,
                    column: column,
                    row: row,
                }));
            }
        }
    }
    /**
     * Setup the socket for v2 API
     */
    #initAPI2(socket) {
        this.logger.silly('init api v2');
        socket.once('new_device', (info) => {
            try {
                // Process the parameter, backwards compatible
                const remoteId = typeof info === 'string' ? info : info.id;
                const clientInfo = typeof info === 'string' ? { id: remoteId } : info;
                this.logger.silly('add device: ' + socket.remoteAddress, remoteId);
                let suffix = '';
                if (socket.remoteAddress !== '::1' && !socket.remoteAddress.endsWith('127.0.0.1')) {
                    suffix = socket.remoteAddress.replace(/[^a-z0-9]/gi, '-').toLowerCase();
                }
                // Use ip right now, since the pluginUUID is new on each boot and makes Companion
                // forget all settings for the device. (page and orientation)
                const id = suffix ? `plugin:${suffix}`.replaceAll(/-+/g, '-') : 'plugin';
                socket.id = id;
                socket.supportsPng = !!clientInfo.supportsPng;
                socket.supportsCoordinates = !!clientInfo.supportsCoordinates;
                this.#surfaceController.addElgatoPluginDevice(id, socket);
                socket.currentPageId = this.#surfaceController.devicePageGet(id) || this.#serviceApi.getFirstPageId();
                socket.apireply('new_device', {
                    result: true,
                    // confirm support for opt-in features
                    supportsPng: socket.supportsPng,
                    supportsCoordinates: socket.supportsCoordinates,
                });
                this.#clients.push(socket);
                socket.on('close', () => {
                    this.#surfaceController.removeDevice(id);
                    socket.removeAllListeners('keyup');
                    socket.removeAllListeners('keydown');
                    const index = this.#clients.indexOf(socket);
                    if (index >= 0)
                        this.#clients.splice(index, 1);
                });
            }
            catch (e) {
                this.logger.error(`Elgato plugin add failed: ${e?.message ?? e}`);
                socket.close();
            }
        });
        socket.on('request_button', (args) => {
            this.logger.silly('request_button: ', args);
            if ('column' in args || 'row' in args) {
                socket.buttonListeners.add(`${args.page}_${args.column}_${args.row}`);
                socket.apireply('request_button', { result: 'ok' });
                const currentPageNumber = this.#serviceApi.getPageNumberForId(socket.currentPageId);
                const fromLocation = {
                    pageNumber: args.page === null ? (currentPageNumber ?? 0) : Number(args.page),
                    column: Number(args.column),
                    row: Number(args.row),
                };
                const displayLocation = {
                    pageNumber: args.page === null ? null : Number(args.page),
                    column: Number(args.column),
                    row: Number(args.row),
                };
                this.#handleButtonDrawn(displayLocation, this.#serviceApi.getCachedRenderOrGeneratePlaceholder(fromLocation));
            }
            else {
                socket.buttonListeners.add(`${args.page}_${args.bank}`);
                socket.apireply('request_button', { result: 'ok' });
                const xy = oldBankIndexToXY(Number(args.bank) + 1);
                if (xy) {
                    const location = {
                        pageNumber: Number(args.page),
                        column: xy[0],
                        row: xy[1],
                    };
                    this.#handleButtonDrawn(location, this.#serviceApi.getCachedRenderOrGeneratePlaceholder(location));
                }
            }
        });
        socket.on('unrequest_button', (args) => {
            this.logger.silly('unrequest_button: ', args);
            if ('column' in args || 'row' in args) {
                socket.buttonListeners.delete(`${args.page}_${args.column}_${args.row}`);
            }
            else {
                socket.buttonListeners.delete(`${args.page}_${args.bank}`);
            }
            socket.apireply('request_button', { result: 'ok' });
        });
    }
    /**
     * Setup the socket processing and rig the appropriate version processing
     */
    #initSocket(socket) {
        socket.on('version', (args) => {
            if (args.version > 2) {
                // Newer than current api version
                socket.apireply('version', { version: 2, error: 'cannot continue' });
                socket.close();
            }
            else if (args.version === 1) {
                // We don't support v1 anymore
                socket.apireply('version', { version: 2, error: 'no longer supported' });
                socket.close();
            }
            else {
                socket.apireply('version', { version: 2 });
                this.#initAPI2(socket);
            }
        });
    }
    /**
     * Start the service if it is not already running
     */
    listen() {
        if (this.portConfig) {
            this.port = this.userconfig.getKey(this.portConfig);
        }
        if (this.#server === undefined) {
            try {
                this.#server = new WebSocketServer({
                    port: this.port,
                });
                this.#server.on('connection', this.#processIncoming.bind(this));
                this.#server.on('error', (err) => {
                    this.logger.error(`Error: ${err.message}`);
                });
                this.currentState = true;
                this.logger.info('Listening on port ' + this.port);
            }
            catch (e) {
                this.logger.error(`Could not launch: ${e.message}`);
            }
        }
    }
    /**
     * Set up a new socket connection
     */
    #processIncoming(socket, req) {
        const remoteAddress = req.socket.remoteAddress ?? 'unknown';
        this.logger.silly(`New connection from ${remoteAddress}`);
        const wrappedSocket = new ServiceElgatoPluginSocket(socket, remoteAddress);
        this.#initSocket(wrappedSocket);
        socket.on('message', (message) => {
            try {
                // eslint-disable-next-line @typescript-eslint/no-base-to-string
                const data = JSON.parse(message.toString());
                wrappedSocket.emit(data.command, data.arguments);
                //this.logger.silly('emitting command ' + data.command);
            }
            catch (e) {
                this.logger.warn('protocol error:', e);
            }
        });
        socket.on('close', () => {
            this.logger.silly(`Connection from ${remoteAddress} disconnected`);
        });
    }
}
export class ServiceElgatoPluginSocket extends EventEmitter {
    #logger = LogController.createLogger('Surface/ElgatoPlugin/Socket');
    socket;
    id;
    remoteAddress;
    buttonListeners = new Set();
    /**
     *
     */
    supportsPng = false;
    /**
     * Whether the connected plugin supports using coordinates.
     * This also means that it will require explicit subscribing to each dynamic button
     */
    supportsCoordinates = false;
    /**
     * The current page number of the surface
     */
    currentPageId = '';
    #write_queue;
    constructor(socket, remoteAddress) {
        super();
        this.socket = socket;
        this.remoteAddress = remoteAddress;
        this.#write_queue = new ImageWriteQueue(this.#logger, async (_id, partial, render) => {
            const targetSize = 72; // Compatibility
            try {
                const newbuffer = await transformButtonImage(render, null, targetSize, targetSize, imageRs.PixelFormat.Rgb);
                this.apicommand('fillImage', { ...partial, data: newbuffer });
            }
            catch (e) {
                this.#logger.debug(`scale image failed: ${e}\n${e.stack}`);
                this.emit('remove');
                return;
            }
        });
    }
    fillImage(id, partial, render) {
        if (this.supportsPng) {
            this.apicommand('fillImage', {
                ...partial,
                png: true,
                data: render.asDataUrl,
            });
        }
        else {
            this.#write_queue.queue(id, partial, render);
        }
    }
    /**
     * Package and send a command
     * @param command - the command
     * @param args - arguments for the command
     */
    apicommand(command, args) {
        this.socket.send(JSON.stringify({ command: command, arguments: args }));
    }
    /**
     * Package and send a response
     * @param command - the command
     * @param args - arguments for the command
     */
    apireply(command, args) {
        this.socket.send(JSON.stringify({ response: command, arguments: args }));
    }
    close() {
        this.socket.close();
    }
}
//# sourceMappingURL=ElgatoPlugin.js.map