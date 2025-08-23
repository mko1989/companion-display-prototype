import { ServiceTcpBase, TcpClientInfo } from './TcpBase.js';
import type { ServiceApi } from './ServiceApi.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import type { ImageResult } from '../Graphics/ImageResult.js';
/**
 * Class providing the TCP api.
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
export declare class ServiceTcp extends ServiceTcpBase {
    #private;
    constructor(serviceApi: ServiceApi, userconfig: DataUserConfig);
    onButtonDrawn(location: ControlLocation, render: ImageResult): void;
    /**
     * Process an incoming message from a client
     * @param client - the client's tcp socket
     * @param chunk - the incoming message part
     */
    protected processIncoming(client: TcpClientInfo, chunk: string): void;
}
