import { ControlBase } from '../../ControlBase.js';
import { cloneDeep } from 'lodash-es';
import jsonPatch from 'fast-json-patch';
import debounceFn from 'debounce-fn';
import { TriggersEventTimer } from './Events/Timer.js';
import { TriggersEventMisc } from './Events/Misc.js';
import { clamp } from '../../../Resources/Util.js';
import { TriggersEventVariables } from './Events/Variable.js';
import { nanoid } from 'nanoid';
import { VisitorReferencesUpdater } from '../../../Resources/Visitors/ReferencesUpdater.js';
import { VisitorReferencesCollector } from '../../../Resources/Visitors/ReferencesCollector.js';
import { ControlActionRunner } from '../../ActionRunner.js';
import { ControlEntityListPoolTrigger } from '../../Entities/EntityListPoolTrigger.js';
import { EntityModelType } from '@companion-app/shared/Model/EntityModel.js';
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
export class ControlTrigger extends ControlBase {
    type = 'trigger';
    supportsActions = true;
    supportsEvents = true;
    supportsEntities = true;
    supportsStyle = false;
    supportsActionSets = false;
    supportsOptions = true;
    supportsPushed = false;
    /**
     * The defaults options for a trigger
     */
    static DefaultOptions = {
        name: 'New Trigger',
        enabled: false,
        sortOrder: 0,
    };
    /**
     * Enabled condition_true or condition_false events
     */
    #conditionCheckEvents = new Set();
    /**
     * Last value of the condition
     */
    #conditionCheckLastValue = false;
    /**
     * Shared event bus, across all triggers
     */
    #eventBus;
    /**
     * The last time the trigger was executed
     */
    #lastExecuted = null;
    /**
     * The last sent trigger json object
     */
    #lastSentTriggerJson = null;
    /**
     * The events for this trigger
     */
    events = [];
    /**
     * Miscellaneous trigger events helper
     */
    #miscEvents;
    /**
     * Basic trigger configuration
     */
    options;
    /**
     * Timer based trigger events helper
     */
    #timerEvents;
    /**
     * Variables based trigger events helper
     */
    #variablesEvents;
    #actionRunner;
    entities;
    /**
     * Whether this trigger and its parent collection is enabled or not
     */
    #enabled = false;
    #collectionEnabled = false;
    /**
     * @param registry - the application core
     * @param eventBus - the main trigger event bus
     * @param controlId - id of the control
     * @param storage - persisted storage object
     * @param isImport - if this is importing a button, not creating at startup
     */
    constructor(deps, eventBus, controlId, storage, isImport) {
        super(deps, controlId, `Controls/ControlTypes/Triggers/${controlId}`);
        this.#actionRunner = new ControlActionRunner(deps.actionRunner, this.controlId, this.triggerRedraw.bind(this));
        this.entities = new ControlEntityListPoolTrigger({
            controlId,
            commitChange: this.commitChange.bind(this),
            invalidateControl: this.triggerRedraw.bind(this),
            instanceDefinitions: deps.instance.definitions,
            internalModule: deps.internalModule,
            moduleHost: deps.instance.moduleHost,
            variableValues: deps.variables.values,
        });
        this.#eventBus = eventBus;
        this.#timerEvents = new TriggersEventTimer(eventBus, controlId, this.executeActions.bind(this));
        this.#miscEvents = new TriggersEventMisc(eventBus, controlId, this.executeActions.bind(this));
        this.#variablesEvents = new TriggersEventVariables(eventBus, controlId, this.executeActions.bind(this));
        this.options = cloneDeep(ControlTrigger.DefaultOptions);
        this.events = [];
        if (!storage) {
            // New control
            // Save the change
            this.commitChange();
            // Notify interested
        }
        else {
            if (storage.type !== 'trigger')
                throw new Error(`Invalid type given to ControlTriggerInterval: "${storage.type}"`);
            this.options = storage.options || this.options;
            this.entities.loadStorage(storage, true, isImport);
            this.events = storage.events || this.events;
            // Ensure control is stored before setup
            if (isImport)
                setImmediate(() => this.#postProcessImport());
        }
        // Ensure trigger is stored before setup
        setImmediate(() => {
            this.#setupEvents();
        });
    }
    abortDelayedActions(_skip_up, exceptSignal) {
        this.#actionRunner.abortAll(exceptSignal);
    }
    abortDelayedActionsSingle(_skip_up, exceptSignal) {
        this.#actionRunner.abortSingle(exceptSignal);
    }
    checkCollectionIdIsValid(validCollectionIds) {
        if (this.options.collectionId && !validCollectionIds.has(this.options.collectionId)) {
            // collectionId is not valid, remove it
            this.options.collectionId = undefined;
            // The parent collection is now enabled
            this.setCollectionEnabled(true);
            this.commitChange(false);
            return true;
        }
        return false;
    }
    /**
     * Execute the actions of this trigger
     * @param nowTime
     * @param source The source of this execution
     */
    executeActions(nowTime, source) {
        if (source === TriggerExecutionSource.Test) {
            this.logger.debug(`Test Execute ${this.options.name}`);
        }
        else {
            if (!this.options.enabled)
                return;
            // Ensure the condition passes when it is not part of the event
            if (source !== TriggerExecutionSource.ConditionChange) {
                const conditionPasses = this.entities.checkConditionValue();
                if (!conditionPasses)
                    return;
            }
            this.logger.debug(`Execute ${this.options.name}`);
            this.#lastExecuted = nowTime;
            this.#sendTriggerJsonChange();
        }
        const actions = this.entities.getActionEntities();
        this.logger.silly('found actions');
        this.#actionRunner
            .runActions(actions, {
            surfaceId: this.controlId,
            location: undefined,
        })
            .catch((e) => {
            this.logger.error(`Failed to run actions: ${e.message}`);
        });
    }
    /**
     * Collect the instance ids, labels, and variables referenced by this control
     * @param foundConnectionIds - instance ids being referenced
     * @param foundConnectionLabels - instance labels being referenced
     * @param foundVariables - variables being referenced
     */
    collectReferencedConnectionsAndVariables(foundConnectionIds, foundConnectionLabels, foundVariables) {
        new VisitorReferencesCollector(this.deps.internalModule, foundConnectionIds, foundConnectionLabels, foundVariables)
            .visitEntities(this.entities.getAllEntities(), [])
            .visitEvents(this.events);
    }
    /**
     * Inform the control that it has been moved, and anything relying on its location must be invalidated
     */
    triggerLocationHasChanged() {
        this.entities.resubscribeEntities(EntityModelType.Feedback, 'internal');
    }
    /**
     * Convert this control to JSON
     * To be sent to the client and written to the db
     * @param clone - Whether to return a cloned object
     */
    toJSON(clone = true) {
        const obj = {
            type: this.type,
            options: this.options,
            actions: this.entities.getActionEntities().map((e) => e.asEntityModel(true)),
            condition: this.entities.getFeedbackEntities().map((e) => e.asEntityModel(true)),
            events: this.events,
            localVariables: this.entities.getLocalVariableEntities().map((e) => e.asEntityModel(true)),
        };
        return clone ? cloneDeep(obj) : obj;
    }
    toTriggerJSON() {
        const eventStrings = [];
        for (const event of this.events) {
            if (event.enabled) {
                switch (event.type) {
                    case 'interval':
                        eventStrings.push(this.#timerEvents.getIntervalDescription(event));
                        break;
                    case 'timeofday':
                        eventStrings.push(this.#timerEvents.getTimeOfDayDescription(event));
                        break;
                    case 'specificDate':
                        eventStrings.push(this.#timerEvents.getSpecificDateDescription(event));
                        break;
                    case 'sun_event':
                        eventStrings.push(this.#timerEvents.getSunDescription(event));
                        break;
                    case 'startup':
                        eventStrings.push('Startup');
                        break;
                    case 'client_connect':
                        eventStrings.push('Web client connect');
                        break;
                    case 'button_press':
                        eventStrings.push('On any button press');
                        break;
                    case 'button_depress':
                        eventStrings.push('On any button depress');
                        break;
                    case 'condition_true':
                        eventStrings.push('On condition becoming true');
                        break;
                    case 'condition_false':
                        eventStrings.push('On condition becoming false');
                        break;
                    case 'variable_changed':
                        eventStrings.push(this.#variablesEvents.getVariablesChangedDescription(event));
                        break;
                    case 'computer_locked':
                        eventStrings.push('On computer becoming locked');
                        break;
                    case 'computer_unlocked':
                        eventStrings.push('On computer becoming unlocked');
                        break;
                    default:
                        eventStrings.push('Unknown event');
                        break;
                }
            }
        }
        return {
            type: this.type,
            ...this.options,
            lastExecuted: this.#lastExecuted,
            description: eventStrings.join('<br />'),
        };
    }
    /**
     * Start or stop the trigger from running
     */
    #setupEvents(restartEvents = true) {
        this.#timerEvents.setEnabled(this.#enabled);
        this.#miscEvents.setEnabled(this.#enabled);
        this.#variablesEvents.setEnabled(this.#enabled);
        this.#eventBus.emit('trigger_enabled', this.controlId, this.#enabled);
        if (restartEvents) {
            // Event runner cleanup
            for (const event of this.events) {
                this.#restartEvent(event);
            }
        }
    }
    /**
     * Rename an instance for variables used in this control
     * @param labelFrom - the old instance short name
     * @param labelTo - the new instance short name
     * @access public
     */
    renameVariables(labelFrom, labelTo) {
        // Fix up references
        const changed = new VisitorReferencesUpdater(this.deps.internalModule, { [labelFrom]: labelTo }, undefined)
            .visitEntities(this.entities.getAllEntities(), [])
            .visitEvents(this.events)
            .recheckChangedFeedbacks()
            .hasChanges();
        // 'redraw' if needed and save changes
        this.commitChange(changed);
    }
    #restartEvent(event) {
        if (event.enabled) {
            switch (event.type) {
                case 'interval':
                    this.#timerEvents.setInterval(event.id, Number(event.options.seconds));
                    break;
                case 'timeofday':
                    this.#timerEvents.setTimeOfDay(event.id, event.options);
                    break;
                case 'specificDate':
                    this.#timerEvents.setSpecificDate(event.id, event.options);
                    break;
                case 'sun_event':
                    this.#timerEvents.setSun(event.id, event.options);
                    break;
                case 'startup':
                    this.#miscEvents.setStartup(event.id, Number(event.options.delay));
                    break;
                case 'client_connect':
                    this.#miscEvents.setClientConnect(event.id, Number(event.options.delay));
                    break;
                case 'button_press':
                    this.#miscEvents.setControlPress(event.id, true);
                    break;
                case 'button_depress':
                    this.#miscEvents.setControlPress(event.id, false);
                    break;
                case 'condition_true':
                    this.#conditionCheckEvents.add(event.id);
                    this.triggerRedraw(); // Recheck the condition
                    break;
                case 'condition_false':
                    this.#conditionCheckEvents.add(event.id);
                    this.triggerRedraw(); // Recheck the condition
                    break;
                case 'variable_changed':
                    this.#variablesEvents.setVariableChanged(event.id, String(event.options.variableId));
                    break;
                case 'computer_locked':
                    this.#miscEvents.setComputerLocked(event.id, true);
                    break;
                case 'computer_unlocked':
                    this.#miscEvents.setComputerLocked(event.id, false);
                    break;
                default:
                    this.logger.warn(`restartEvent called for unknown type: ${event.type}`);
                    break;
            }
        }
        else {
            this.#stopEvent(event);
        }
    }
    #stopEvent(event) {
        switch (event.type) {
            case 'interval':
                this.#timerEvents.clearInterval(event.id);
                break;
            case 'timeofday':
                this.#timerEvents.clearTimeOfDay(event.id);
                break;
            case 'specificDate':
                this.#timerEvents.clearSpecificDate(event.id);
                break;
            case 'sun_event':
                this.#timerEvents.clearSun(event.id);
                break;
            case 'startup':
                this.#miscEvents.clearStartup(event.id);
                break;
            case 'client_connect':
                this.#miscEvents.clearClientConnect(event.id);
                break;
            case 'button_press':
            case 'button_depress':
                this.#miscEvents.clearControlPress(event.id);
                break;
            case 'condition_true':
                this.#conditionCheckEvents.delete(event.id);
                break;
            case 'condition_false':
                this.#conditionCheckEvents.delete(event.id);
                break;
            case 'variable_changed':
                this.#variablesEvents.clearVariableChanged(event.id);
                break;
            case 'computer_locked':
            case 'computer_unlocked':
                this.#miscEvents.clearComputerLocked(event.id);
                break;
            default:
                this.logger.warn(`stopEvent called for unknown type: ${event.type}`);
                break;
        }
    }
    /**
     * Update an option field of this control
     */
    // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
    optionsSetField(key, value, forceSet) {
        if (!forceSet && (key === 'sortOrder' || key === 'collectionId'))
            throw new Error('sortOrder cannot be set by the client');
        // @ts-expect-error mistmatch in types
        this.options[key] = value;
        if (key === 'enabled') {
            // Pretend the collection changed, to re-trigger the events
            this.setCollectionEnabled(this.#collectionEnabled);
        }
        this.commitChange();
        return true;
    }
    /**
     * If this control was imported to a running system, do some data cleanup/validation
     */
    #postProcessImport() {
        this.entities.resubscribeEntities();
        this.commitChange();
        this.sendRuntimePropsChange();
    }
    /**
     * Emit a change to the runtime properties of this control.
     * This is for any properties that the ui may want about this control which are not persisted in toJSON()
     * This is done via this.toRuntimeJSON()
     */
    #sendTriggerJsonChange() {
        const newJson = cloneDeep(this.toTriggerJSON());
        if (this.deps.changeEvents.listenerCount('triggerChange') > 0) {
            if (this.#lastSentTriggerJson) {
                const patch = jsonPatch.compare(this.#lastSentTriggerJson || {}, newJson || {});
                if (patch.length > 0) {
                    this.deps.changeEvents.emit('triggerChange', this.controlId, {
                        type: 'update',
                        controlId: this.controlId,
                        patch,
                    });
                }
            }
            else {
                this.deps.changeEvents.emit('triggerChange', this.controlId, {
                    type: 'add',
                    controlId: this.controlId,
                    info: newJson,
                });
            }
        }
        this.#lastSentTriggerJson = newJson;
    }
    setCollectionEnabled(enabled) {
        this.#collectionEnabled = !!enabled;
        const newEnabled = this.#collectionEnabled && this.options.enabled;
        if (this.#enabled !== newEnabled) {
            this.#enabled = newEnabled;
            this.#setupEvents(false);
        }
        else {
            // Report the change, for internal feedbacks
            this.#eventBus.emit('trigger_enabled', this.controlId, this.#enabled);
        }
    }
    commitChange(redraw = true) {
        super.commitChange(redraw);
        this.#sendTriggerJsonChange();
    }
    destroy() {
        this.#timerEvents.destroy();
        this.#miscEvents.destroy();
        this.#variablesEvents.destroy();
        this.#eventBus.emit('trigger_enabled', this.controlId, false);
        this.entities.destroy();
        super.destroy();
        if (this.deps.changeEvents.listenerCount('triggerChange') > 0) {
            this.deps.changeEvents.emit('triggerChange', this.controlId, {
                type: 'remove',
                controlId: this.controlId,
            });
        }
    }
    /**
     * Trigger a recheck of the condition, as something has changed and it might be the 'condition'
     * @access protected
     */
    triggerRedraw = debounceFn(() => {
        try {
            const newStatus = this.entities.checkConditionValue();
            const runOnTrue = this.events.some((event) => event.enabled && event.type === 'condition_true');
            const runOnFalse = this.events.some((event) => event.enabled && event.type === 'condition_false');
            if (this.options.enabled &&
                this.#conditionCheckEvents.size > 0 &&
                ((runOnTrue && newStatus && !this.#conditionCheckLastValue) ||
                    (runOnFalse && !newStatus && this.#conditionCheckLastValue))) {
                setImmediate(() => {
                    this.executeActions(Date.now(), TriggerExecutionSource.ConditionChange);
                });
            }
            this.#conditionCheckLastValue = newStatus;
        }
        catch (e) {
            this.logger.warn(`Failed to recheck condition: ${e}`);
        }
    }, {
        before: false,
        after: true,
        wait: 10,
        maxWait: 20,
    });
    // Events
    /**
     * Add an event to this control
     */
    eventAdd(eventItem) {
        this.events.push(eventItem);
        // Inform relevant module
        this.#restartEvent(eventItem);
        this.commitChange(false);
        return true;
    }
    /**
     * Duplicate an event on this control
     */
    eventDuplicate(id) {
        const index = this.events.findIndex((fb) => fb.id === id);
        if (index !== -1) {
            const eventItem = cloneDeep(this.events[index]);
            eventItem.id = nanoid();
            this.events.splice(index + 1, 0, eventItem);
            this.#restartEvent(eventItem);
            this.commitChange(false);
            return true;
        }
        return false;
    }
    /**
     * Enable or disable an event
     */
    eventEnabled(id, enabled) {
        for (const event of this.events) {
            if (event && event.id === id) {
                event.enabled = !!enabled;
                // Restart event
                this.#restartEvent(event);
                this.commitChange(false);
                return true;
            }
        }
        return false;
    }
    /**
     * Set event headline
     */
    eventHeadline(id, headline) {
        for (const event of this.events) {
            if (event && event.id === id) {
                event.headline = headline;
                this.commitChange(false);
                return true;
            }
        }
        return false;
    }
    /**
     * Remove an event from this control
     */
    eventRemove(id) {
        const index = this.events.findIndex((ev) => ev.id === id);
        if (index !== -1) {
            const event = this.events[index];
            this.events.splice(index, 1);
            this.#stopEvent(event);
            this.commitChange(false);
            return true;
        }
        else {
            return false;
        }
    }
    /**
     * Reorder an event in the list
     * @param oldIndex the index of the event to move
     * @param newIndex the target index of the event
     */
    eventReorder(oldIndex, newIndex) {
        oldIndex = clamp(oldIndex, 0, this.events.length);
        newIndex = clamp(newIndex, 0, this.events.length);
        this.events.splice(newIndex, 0, ...this.events.splice(oldIndex, 1));
        this.commitChange(false);
        return true;
    }
    /**
     * Update an option for an event
     */
    // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
    eventSetOptions(id, key, value) {
        for (const event of this.events) {
            if (event && event.id === id) {
                if (!event.options)
                    event.options = {};
                event.options[key] = value;
                // Restart event
                this.#restartEvent(event);
                this.commitChange(false);
                return true;
            }
        }
        return false;
    }
    /**
     * Execute a press of this control
     */
    pressControl(_pressed, _surfaceId) {
        // Nothing to do
    }
    getBitmapSize() {
        return null;
    }
}
//# sourceMappingURL=Trigger.js.map