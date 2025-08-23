import LogController from '../../../../Log/Controller.js';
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
export class TriggersEventVariables {
    /**
     * Whether the trigger is currently enabled
     */
    #enabled = false;
    /**
     * Shared event bus, across all triggers
     */
    #eventBus;
    /**
     * The control id of the parent trigger
     */
    #controlId;
    /**
     * Execute the actions of the parent trigger
     */
    #executeActions;
    /**
     * The logger for this class
     */
    #logger;
    /**
     * Enabled time of day events
     */
    #variableChangeEvents = [];
    constructor(eventBus, controlId, executeActions) {
        this.#logger = LogController.createLogger(`Controls/Triggers/Events/Variables/${controlId}`);
        this.#eventBus = eventBus;
        this.#controlId = controlId;
        this.#executeActions = executeActions;
        this.#eventBus.on('variables_changed', this.#onVariablesChanged);
    }
    /**
     * Destroy this event handler
     */
    destroy() {
        this.#eventBus.off('variables_changed', this.#onVariablesChanged);
    }
    /**
     * Get a description for a variable_changed event
     */
    getVariablesChangedDescription(event) {
        return `When <strong>$(${event.options.variableId})</strong> changes`;
    }
    /**
     * Handler for the variable_changed event
     * @param allChangedVariables Set of all the variables that have changed
     */
    #onVariablesChanged = (allChangedVariables, fromControlId) => {
        // If the event is from a control, but not the same control, ignore it
        if (fromControlId && fromControlId !== this.#controlId)
            return;
        if (this.#enabled) {
            let execute = false;
            for (const event of this.#variableChangeEvents) {
                if (allChangedVariables.has(event.variableId)) {
                    execute = true;
                }
            }
            if (execute) {
                const nowTime = Date.now();
                setImmediate(() => {
                    try {
                        this.#executeActions(nowTime, TriggerExecutionSource.Other);
                    }
                    catch (e) {
                        this.#logger.warn(`Execute actions failed: ${e?.toString?.() ?? e?.message ?? e}`);
                    }
                });
            }
        }
    };
    /**
     * Set whether the events are enabled
     */
    setEnabled(enabled) {
        this.#enabled = enabled;
    }
    /**
     * Add a variable_changed event listener
     * @param id Id of the event
     * @param variableId Id of the variable to watch
     */
    setVariableChanged(id, variableId) {
        this.clearVariableChanged(id);
        this.#variableChangeEvents.push({
            id,
            variableId,
        });
    }
    /**
     * Remove a variable_changed event listener
     * @param id Id of the event
     */
    clearVariableChanged(id) {
        this.#variableChangeEvents = this.#variableChangeEvents.filter((int) => int.id !== id);
    }
}
//# sourceMappingURL=Variable.js.map