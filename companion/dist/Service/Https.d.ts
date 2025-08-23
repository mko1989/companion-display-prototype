import { ServiceBase } from './Base.js';
import type { UIExpress } from '../UI/Express.js';
import type { UIHandler } from '../UI/Handler.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
/**
 * Class providing the HTTPS web interface.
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
export declare class ServiceHttps extends ServiceBase {
    #private;
    constructor(userconfig: DataUserConfig, express: UIExpress, io: UIHandler);
    /**
     * Start the service if it is not already running
     * @access protected
     */
    listen(): void;
    close(): void;
    /**
     * Try to start the service with a certificate
     * @param credentials - the certificate information
     */
    startServer(credentials: ServiceHttpsCredentials): void;
    updateBindIp(bindIp: string): void;
    /**
     * Process an update userconfig value and enable/disable the module, if necessary.
     */
    updateUserConfig(key: string, value: boolean | number | string): void;
}
interface ServiceHttpsCredentials {
    key: string;
    cert: string;
    ca?: string;
}
export {};
