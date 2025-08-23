import type { ServiceApi } from './ServiceApi.js';
import { ServiceUdpBase, DgramRemoteInfo } from './UdpBase.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
/**
 * Class providing the Artnet api.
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
export declare class ServiceArtnet extends ServiceUdpBase {
    #private;
    constructor(serviceApi: ServiceApi, userconfig: DataUserConfig);
    /**
     * Process an incoming message from a remote
     * @param data - the incoming message
     * @param _remote - remote address information
     */
    processIncoming(data: Buffer, _remote: DgramRemoteInfo): void;
}
