import { ServiceBase } from './Base.js';
import net from 'net';
import LogController from '../Log/Controller.js';
import { SatelliteSocketWrapper, ServiceSatelliteApi } from './SatelliteApi.js';
/**
 * Class providing the Satellite/Remote Surface api over tcp.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 2.2.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export class ServiceSatelliteTcp extends ServiceBase {
    #api;
    #server = undefined;
    #clients = new Set();
    constructor(appInfo, surfaceController, userconfig) {
        super(userconfig, 'Service/SatelliteTcp', null, null);
        this.#api = new ServiceSatelliteApi(appInfo, surfaceController);
        this.port = 16622;
        this.init();
    }
    listen() {
        this.#server = net.createServer((socket) => {
            const name = socket.remoteAddress + ':' + socket.remotePort;
            const socketLogger = LogController.createLogger(`Service/SatelliteTcp/${name}`);
            this.#clients.add(socket);
            socket.setTimeout(5000);
            socket.on('error', (e) => {
                this.#clients.delete(socket);
                socketLogger.silly('socket error:', e);
            });
            const { processMessage, cleanupDevices } = this.#api.initSocket(socketLogger, new SatelliteTcpSocket(socket));
            const doCleanup = () => {
                this.#clients.delete(socket);
                const count = cleanupDevices();
                socketLogger.info(`connection closed with ${count} connected surfaces`);
                socket.removeAllListeners('data');
                socket.removeAllListeners('close');
            };
            socket.on('timeout', () => {
                socketLogger.debug('socket timeout');
                socket.end();
                doCleanup();
            });
            socket.on('close', doCleanup);
            socket.on('data', (data) => processMessage(data.toString()));
        });
        this.#server.on('error', (e) => {
            this.logger.debug(`listen-socket error: ${e}`);
        });
        try {
            this.#server.listen(this.port);
        }
        catch (_e) {
            this.logger.debug(`ERROR opening tcp port ${this.port} for companion satellite devices`);
        }
    }
    close() {
        if (this.#server) {
            this.#server.close();
            this.#server = undefined;
        }
        // Disconnect all clients
        this.#clients.forEach((socket) => {
            try {
                socket.destroy();
            }
            catch (_e) {
                // Ignore failure
            }
        });
        this.#clients.clear();
    }
}
class SatelliteTcpSocket extends SatelliteSocketWrapper {
    #socket;
    get remoteAddress() {
        return this.#socket.remoteAddress;
    }
    constructor(socket) {
        super();
        this.#socket = socket;
    }
    destroy() {
        this.#socket.destroy();
    }
    write(data) {
        this.#socket.write(data);
    }
}
//# sourceMappingURL=SatelliteTcp.js.map