import { Logger } from '../Log/Controller.js';
import type { AppInfo } from '../Registry.js';
import type { SurfaceController } from '../Surface/Controller.js';
export type SatelliteMessageArgs = Record<string, string | number | boolean>;
export declare abstract class SatelliteSocketWrapper {
    abstract readonly remoteAddress?: string;
    protected abstract write(data: string): void;
    sendMessage(messageName: string, status: 'OK' | 'ERROR' | null, deviceId: string | null, args: SatelliteMessageArgs): void;
    abstract destroy(): void;
}
export interface SatelliteInitSocketResult {
    processMessage: (data: string) => void;
    cleanupDevices: () => number;
}
/**
 * Class providing the Satellite/Remote Surface api.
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
export declare class ServiceSatelliteApi {
    #private;
    constructor(appInfo: AppInfo, surfaceController: SurfaceController);
    /**
     * Set up a client socket
     */
    initSocket(socketLogger: Logger, socket: SatelliteSocketWrapper): SatelliteInitSocketResult;
}
