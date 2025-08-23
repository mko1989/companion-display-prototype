import OSC from 'osc';
import { ServiceOscBase } from './OscBase.js';
/**
 * Class providing OSC send services.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 1.0.7
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export class ServiceOscSender extends ServiceOscBase {
    constructor(userconfig) {
        super(userconfig, 'Service/OscSender', null, null);
        this.port = 0;
        this.init();
    }
    /**
     * Process an incoming message from a client
     */
    processIncoming() { }
    /**
     * Send an OSC command to a host
     * @param host - the receiving host
     * @param port - the receiving port
     * @param path - the OSC path
     * @param args - arguments to include
     */
    send(host, port, path, args) {
        if (this.server !== undefined) {
            this.server.send({
                address: path,
                args: args,
            }, host, port);
        }
    }
    /**
     * Send multiple OSC commands to a host
     * @param host - the receiving host
     * @param port - the receiving port
     * @param time - OSC 64-bit time tag (see OSC specification); <code>0</code> to send immediately
     * @param bundle - the packages to send
     */
    sendBundle(host, port, time, bundle) {
        if (this.server !== undefined && bundle !== undefined) {
            this.server.send({
                // @ts-expect-error Bad typescript definitions
                timeTag: OSC.timeTag(time),
                packets: bundle,
            }, host, port);
        }
    }
}
//# sourceMappingURL=OscSender.js.map