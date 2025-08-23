import { ServiceBase } from './Base.js';
// @ts-expect-error No types for videohub-server
import VideohubServer from 'videohub-server';
/**
 * Class providing the Videohub Server api.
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
export class ServiceVideohubPanel extends ServiceBase {
    #surfaceController;
    #server = undefined;
    /**
     * The remote devices
     */
    #devices = new Map();
    constructor(surfaceController, userconfig) {
        super(userconfig, 'Service/VideohubPanel', 'videohub_panel_enabled', null);
        this.#surfaceController = surfaceController;
        this.init();
    }
    listen() {
        this.#server = new VideohubServer({
            manualConfigure: true,
        });
        this.#server.on('error', (e) => {
            this.logger.debug(`listen-socket error: ${e}`);
        });
        this.#server.on('connect', this.#connectPanel.bind(this));
        this.#server.on('disconnect', this.#disconnectPanel.bind(this));
        this.#server.on('press', this.#pressPanel.bind(this));
        try {
            this.#server.start();
            this.currentState = true;
        }
        catch (_e) {
            this.logger.debug(`ERROR opening videohub server port`);
        }
    }
    close() {
        if (this.#server) {
            this.#server.destroy();
            this.#server = undefined;
        }
    }
    /**
     * Panel connected
     */
    #connectPanel(id, info, remoteAddress) {
        const fullId = `videohub:${id}`;
        this.logger.info(`Panel "${fullId}" connected from ${remoteAddress}`);
        const device = this.#surfaceController.addVideohubPanelDevice({
            path: fullId,
            remoteAddress: remoteAddress,
            productName: `Videohub ${info.model}`,
            panelInfo: info,
            server: this.#server,
            serverId: remoteAddress, // TODO
        });
        this.#devices.set(fullId, {
            id: fullId,
            device: device,
        });
    }
    /**
     * Panel disconnected
     */
    #disconnectPanel(id) {
        const fullId = `videohub:${id}`;
        this.logger.info(`Panel "${fullId}" disconnected from`);
        this.#devices.delete(fullId);
        this.#surfaceController.removeDevice(fullId);
    }
    /**
     * Panel button pressed
     */
    #pressPanel(id, destination, button) {
        const fullId = `videohub:${id}`;
        this.logger.debug(`Panel "${fullId}" pressed ${destination}-${button}`);
        const device = this.#devices.get(fullId);
        if (device) {
            device.device.doButton(destination, button);
        }
    }
}
//# sourceMappingURL=VideohubPanel.js.map