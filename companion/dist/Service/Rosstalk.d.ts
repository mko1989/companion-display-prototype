import { ServiceTcpBase, TcpClientInfo } from './TcpBase.js';
import type { ServiceApi } from './ServiceApi.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
/**
 * Class providing the Rosstalk api.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Justin Osborne <justin@eblah.com>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 2.1.1
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ServiceRosstalk extends ServiceTcpBase {
    #private;
    constructor(serviceApi: ServiceApi, userconfig: DataUserConfig);
    /**
     * Process an incoming message from a client
     * @param _client - the client's tcp socket
     * @param data - the incoming message part
     * @access protected
     */
    processIncoming(_client: TcpClientInfo, data: string): void;
}
