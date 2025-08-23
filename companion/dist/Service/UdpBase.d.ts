import { ServiceBase } from './Base.js';
import dgram from 'dgram';
/**
 * Abstract class providing base functionality for UDP services.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 2.3.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare abstract class ServiceUdpBase extends ServiceBase {
    protected server: dgram.Socket | undefined;
    /**
     * Start the service if it is not already running
     */
    protected listen(): void;
    protected close(): void;
    /**
     * Process an incoming message from a remote
     * @param data - the incoming message
     * @param remote - remote address information
     */
    protected abstract processIncoming(data: Buffer, remote: DgramRemoteInfo): void;
}
export interface DgramRemoteInfo {
    address: string;
    family: string;
    port: number;
    size: number;
}
