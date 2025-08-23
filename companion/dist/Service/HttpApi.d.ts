import type { UIExpress } from '../UI/Express.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { ServiceApi } from './ServiceApi.js';
/**
 * Class providing the HTTP API.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @author Cole Bewley <cole.bewley@kjrh.com>
 * @since 1.2.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ServiceHttpApi {
    #private;
    logger: import("winston").Logger;
    constructor(serviceApi: ServiceApi, userconfigController: DataUserConfig, express: UIExpress);
}
