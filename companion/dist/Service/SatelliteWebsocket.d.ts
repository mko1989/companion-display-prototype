import { ServiceBase } from './Base.js';
import type { AppInfo } from '../Registry.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { SurfaceController } from '../Surface/Controller.js';
/**
 * Class providing the Satellite/Remote Surface api over websockets.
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
export declare class ServiceSatelliteWebsocket extends ServiceBase {
    #private;
    constructor(appInfo: AppInfo, surfaceController: SurfaceController, userconfig: DataUserConfig);
    listen(): void;
    close(): void;
}
