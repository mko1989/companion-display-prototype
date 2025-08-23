import { ServiceBase } from './Base.js';
import OSC, { OscReceivedMessage } from 'osc';
/**
 * Abstract class providing base functionality for OSC services.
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
export declare abstract class ServiceOscBase extends ServiceBase {
    protected server: OSC.UDPPort | undefined;
    /**
     * Start the service if it is not already running
     */
    protected listen(): void;
    protected close(): void;
    /**
     * Process an incoming message from a client
     * @param message - the incoming message part
     */
    protected abstract processIncoming(message: OscReceivedMessage): void;
}
