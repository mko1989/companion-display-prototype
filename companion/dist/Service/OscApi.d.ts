import { RegexRouter } from './RegexRouter.js';
import type { ServiceApi } from './ServiceApi.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
/**
 * Class providing the OSC API.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 1.2.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ServiceOscApi {
    #private;
    get router(): RegexRouter;
    constructor(serviceApi: ServiceApi, userconfig: DataUserConfig);
}
