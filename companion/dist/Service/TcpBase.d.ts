import { ServiceBase } from './Base.js';
import net, { Socket } from 'net';
/**
 * Abstract class providing base functionality for TCP services.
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
export declare abstract class ServiceTcpBase extends ServiceBase {
    protected server: net.Server | undefined;
    /**
     * This stored client sockets
     */
    protected readonly clients: Set<net.Socket>;
    /**
     * Start the service if it is not already running
     */
    protected listen(): void;
    protected close(): void;
    /**
     * Process an incoming message from a client
     */
    protected abstract processIncoming(client: TcpClientInfo, chunk: string): void;
}
export interface TcpClientInfo {
    name: string;
    receiveBuffer: string;
    socket: Socket;
}
