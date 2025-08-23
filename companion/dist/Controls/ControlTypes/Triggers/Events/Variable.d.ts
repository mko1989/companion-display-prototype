import type { TriggerEvents } from '../../../../Controls/TriggerEvents.js';
import type { EventInstance } from '@companion-app/shared/Model/EventModel.js';
import { TriggerExecutionSource } from '../TriggerExecutionSource.js';
/**
 * This is the runner for variables based trigger events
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
export declare class TriggersEventVariables {
    #private;
    constructor(eventBus: TriggerEvents, controlId: string, executeActions: (nowTime: number, source: TriggerExecutionSource) => void);
    /**
     * Destroy this event handler
     */
    destroy(): void;
    /**
     * Get a description for a variable_changed event
     */
    getVariablesChangedDescription(event: EventInstance): string;
    /**
     * Set whether the events are enabled
     */
    setEnabled(enabled: boolean): void;
    /**
     * Add a variable_changed event listener
     * @param id Id of the event
     * @param variableId Id of the variable to watch
     */
    setVariableChanged(id: string, variableId: string): void;
    /**
     * Remove a variable_changed event listener
     * @param id Id of the event
     */
    clearVariableChanged(id: string): void;
}
