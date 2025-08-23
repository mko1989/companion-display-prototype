import { RegexRouter } from './RegexRouter.js';
import type { UserConfigModel } from '@companion-app/shared/Model/UserConfigModel.js';
import type { ServiceApi } from './ServiceApi.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
/**
 * Common API command processing for {@link ServiceTcp} and {@link ServiceUdp}.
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
export declare class ServiceTcpUdpApi {
    #private;
    protected readonly logger: import("winston").Logger;
    get router(): RegexRouter;
    /**
     * @param registry - the core registry
     * @param protocolName - the protocol name
     * @param legacyRoutesEnableKey - Userconfig key to enable/disable legacy routes
     */
    constructor(serviceApi: ServiceApi, userconfig: DataUserConfig, protocolName: string, legacyRoutesEnableKey: keyof UserConfigModel | null);
    /**
     * Fire an API command from a raw TCP/UDP command
     */
    parseApiCommand(data: string): Promise<string | undefined | void>;
}
export declare class ApiMessageError extends Error {
    constructor(message: string);
}
