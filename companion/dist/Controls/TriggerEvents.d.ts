import EventEmitter from 'events';
interface TriggerEventsEvents {
    tick: [nowSeconds: number, nowMilliseconds: number];
    startup: [];
    client_connect: [];
    locked: [locked: boolean];
    trigger_enabled: [controlId: string, enabled: boolean];
    trigger_collections_enabled: [];
    control_press: [controlId: string, pressed: boolean, surfaceId: string | undefined];
    variables_changed: [changed: Set<string>, fromControlId: string | null];
}
/**
 * Main bus for trigger events
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 3.0.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class TriggerEvents extends EventEmitter<TriggerEventsEvents> {
    #private;
    constructor();
    /**
     * Get the last tick time emitted
     */
    getLastTickTime(): number;
}
export {};
