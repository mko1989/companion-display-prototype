import { ControlBase } from '../../ControlBase.js';
import type { TriggerEvents } from '../../TriggerEvents.js';
import type { ControlWithActions, ControlWithEntities, ControlWithEvents, ControlWithOptions, ControlWithoutActionSets, ControlWithoutPushed, ControlWithoutStyle } from '../../IControlFragments.js';
import type { ClientTriggerData, TriggerModel, TriggerOptions } from '@companion-app/shared/Model/TriggerModel.js';
import type { EventInstance } from '@companion-app/shared/Model/EventModel.js';
import type { ControlDependencies } from '../../ControlDependencies.js';
import { ControlEntityListPoolTrigger } from '../../Entities/EntityListPoolTrigger.js';
import { TriggerExecutionSource } from './TriggerExecutionSource.js';
/**
 * Class for an interval trigger.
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
export declare class ControlTrigger extends ControlBase<TriggerModel> implements ControlWithActions, ControlWithEvents, ControlWithEntities, ControlWithoutStyle, ControlWithoutActionSets, ControlWithOptions, ControlWithoutPushed {
    #private;
    readonly type = "trigger";
    readonly supportsActions = true;
    readonly supportsEvents = true;
    readonly supportsEntities = true;
    readonly supportsStyle = false;
    readonly supportsActionSets = false;
    readonly supportsOptions = true;
    readonly supportsPushed = false;
    /**
     * The defaults options for a trigger
     */
    static DefaultOptions: TriggerOptions;
    /**
     * The events for this trigger
     */
    events: EventInstance[];
    /**
     * Basic trigger configuration
     */
    options: TriggerOptions;
    readonly entities: ControlEntityListPoolTrigger;
    /**
     * @param registry - the application core
     * @param eventBus - the main trigger event bus
     * @param controlId - id of the control
     * @param storage - persisted storage object
     * @param isImport - if this is importing a button, not creating at startup
     */
    constructor(deps: ControlDependencies, eventBus: TriggerEvents, controlId: string, storage: TriggerModel | null, isImport: boolean);
    abortDelayedActions(_skip_up: boolean, exceptSignal: AbortSignal | null): void;
    abortDelayedActionsSingle(_skip_up: boolean, exceptSignal: AbortSignal): void;
    checkCollectionIdIsValid(validCollectionIds: ReadonlySet<string>): boolean;
    /**
     * Execute the actions of this trigger
     * @param nowTime
     * @param source The source of this execution
     */
    executeActions(nowTime: number, source: TriggerExecutionSource): void;
    /**
     * Collect the instance ids, labels, and variables referenced by this control
     * @param foundConnectionIds - instance ids being referenced
     * @param foundConnectionLabels - instance labels being referenced
     * @param foundVariables - variables being referenced
     */
    collectReferencedConnectionsAndVariables(foundConnectionIds: Set<string>, foundConnectionLabels: Set<string>, foundVariables: Set<string>): void;
    /**
     * Inform the control that it has been moved, and anything relying on its location must be invalidated
     */
    triggerLocationHasChanged(): void;
    /**
     * Convert this control to JSON
     * To be sent to the client and written to the db
     * @param clone - Whether to return a cloned object
     */
    toJSON(clone?: boolean): TriggerModel;
    toTriggerJSON(): ClientTriggerData;
    /**
     * Rename an instance for variables used in this control
     * @param labelFrom - the old instance short name
     * @param labelTo - the new instance short name
     * @access public
     */
    renameVariables(labelFrom: string, labelTo: string): void;
    /**
     * Update an option field of this control
     */
    optionsSetField(key: string, value: any, forceSet?: boolean): boolean;
    setCollectionEnabled(enabled: boolean): void;
    commitChange(redraw?: boolean): void;
    destroy(): void;
    /**
     * Trigger a recheck of the condition, as something has changed and it might be the 'condition'
     * @access protected
     */
    triggerRedraw: import("debounce-fn").DebouncedFunction<[], void | undefined>;
    /**
     * Add an event to this control
     */
    eventAdd(eventItem: EventInstance): boolean;
    /**
     * Duplicate an event on this control
     */
    eventDuplicate(id: string): boolean;
    /**
     * Enable or disable an event
     */
    eventEnabled(id: string, enabled: boolean): boolean;
    /**
     * Set event headline
     */
    eventHeadline(id: string, headline: string): boolean;
    /**
     * Remove an event from this control
     */
    eventRemove(id: string): boolean;
    /**
     * Reorder an event in the list
     * @param oldIndex the index of the event to move
     * @param newIndex the target index of the event
     */
    eventReorder(oldIndex: number, newIndex: number): boolean;
    /**
     * Update an option for an event
     */
    eventSetOptions(id: string, key: string, value: any): boolean;
    /**
     * Execute a press of this control
     */
    pressControl(_pressed: boolean, _surfaceId: string | undefined): void;
    getBitmapSize(): {
        width: number;
        height: number;
    } | null;
}
