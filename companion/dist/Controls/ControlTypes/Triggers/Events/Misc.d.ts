import type { TriggerEvents } from '../../../../Controls/TriggerEvents.js';
import { TriggerExecutionSource } from '../TriggerExecutionSource.js';
/**
 * This is a special event runner, it handles miscellaneous simple events *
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
export declare class TriggersEventMisc {
    #private;
    constructor(eventBus: TriggerEvents, controlId: string, executeActions: (nowTime: number, source: TriggerExecutionSource) => void);
    /**
     * Destroy this event handler
     */
    destroy(): void;
    /**
     * Set whether the events are enabled
     */
    setEnabled(enabled: boolean): void;
    /**
     * Add a startup event listener
     * @param id Id of the event
     * @param delay Execution delay (ms) after the event fires
     */
    setStartup(id: string, delay: number): void;
    /**
     * Remove a startup event listener
     */
    clearStartup(id: string): void;
    /**
     * Add a client_connect event listener
     * @param id Id of the event
     * @param delay Execution delay (ms) after the event fires
     */
    setClientConnect(id: string, delay: number): void;
    /**
     * Remove a client_connect event listener
     */
    clearClientConnect(id: string): void;
    /**
     * Add a control_press event listener
     * @param id Id of the event
     * @param pressed Listen for pressed or depressed events
     */
    setControlPress(id: string, pressed: boolean): void;
    /**
     * Remove a control_press event listener
     */
    clearControlPress(id: string): void;
    /**
     * Add a computer_locked or computer_unlocked event listener
     * @param id Id of the event
     * @param isLocked Listen for locked or unlocked events
     */
    setComputerLocked(id: string, isLocked: boolean): void;
    /**
     * Remove a computer_locked or computer_unlocked event listener
     */
    clearComputerLocked(id: string): void;
}
