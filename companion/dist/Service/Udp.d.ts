import { DgramRemoteInfo, ServiceUdpBase } from './UdpBase.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { ServiceApi } from './ServiceApi.js';
/**
 * Class providing the UDP api.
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
export declare class ServiceUdp extends ServiceUdpBase {
    #private;
    constructor(serviceApi: ServiceApi, userconfig: DataUserConfig);
    /**
     * Process an incoming message from a remote
     */
    protected processIncoming(data: Buffer, remote: DgramRemoteInfo): void;
}
