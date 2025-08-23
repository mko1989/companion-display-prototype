import { cloneDeep } from 'lodash-es';
import jsonPatch from 'fast-json-patch';
import debounceFn from 'debounce-fn';
import LogController from '../Log/Controller.js';
import { EventEmitter } from 'node:events';
/**
 * Abstract class for a control.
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
export class ControlBase {
    logger;
    deps;
    /**
     * The last sent config json object
     */
    #lastSentConfigJson = null;
    /**
     * The last sent runtime json object
     */
    #lastSentRuntimeJson = null;
    /**
     * Check the status of a control, and re-draw if needed
     * @returns whether the status changed
     */
    checkButtonStatus;
    controlId;
    updateEvents = new EventEmitter();
    /** If true, the control will not be persisted */
    #noPersistence;
    constructor(deps, controlId, debugNamespace, noPersistence = false) {
        this.logger = LogController.createLogger(debugNamespace);
        this.deps = deps;
        this.controlId = controlId;
        this.updateEvents.setMaxListeners(0);
        this.#noPersistence = noPersistence;
    }
    /**
     * Post-process a change to this control
     * This includes, redrawing, writing to the db and informing any interested clients
     * @param redraw - whether to redraw the control
     */
    commitChange(redraw = true) {
        // Check if the status has changed
        if (typeof this.checkButtonStatus === 'function' && this.checkButtonStatus(false))
            redraw = true;
        // Trigger redraw
        if (redraw)
            this.triggerRedraw();
        const newJson = this.toJSON(true);
        // Save to db
        if (!this.#noPersistence)
            this.deps.dbTable.set(this.controlId, newJson);
        // Now broadcast to any interested clients
        if (this.updateEvents.listenerCount('update') > 0) {
            const patch = jsonPatch.compare(this.#lastSentConfigJson || {}, newJson || {});
            if (patch.length > 0) {
                this.updateEvents.emit('update', { type: 'config', patch });
            }
        }
        this.#lastSentConfigJson = newJson;
    }
    /**
     * Prepare this control for deletion, this should be extended by controls.
     * Immediately after this is called, it will be removed from the store, and assumed to be fully deleted
     */
    destroy() {
        // Inform clients
        this.updateEvents.emit('update', { type: 'destroy' });
    }
    /**
     * Get the complete style object of a button
     * @returns the processed style of the button
     */
    getDrawStyle() {
        return null;
    }
    /**
     * Emit a change to the runtime properties of this control.
     * This is for any properties that the ui may want about this control which are not persisted in toJSON()
     * This is done via this.toRuntimeJSON()
     */
    sendRuntimePropsChange() {
        const newJson = cloneDeep(this.toRuntimeJSON());
        // Now broadcast to any interested clients
        if (this.updateEvents.listenerCount('update') > 0) {
            const patch = jsonPatch.compare(this.#lastSentRuntimeJson || {}, newJson || {});
            if (patch.length > 0) {
                this.updateEvents.emit('update', { type: 'runtime', patch });
            }
        }
        this.#lastSentRuntimeJson = newJson;
    }
    /**
     * Get any volatile properties for the control
     * Not all controls have additional data
     */
    toRuntimeJSON() {
        return {};
    }
    /**
     * Trigger a redraw of this control, if it can be drawn
     */
    triggerRedraw = debounceFn(() => {
        // This is a hacky way of ensuring we don't schedule two invalidations in short succession when doing lots of work
        // Long term this should be replaced with a proper work queue inside GraphicsController
        if (this.#pendingDraw)
            return;
        this.#pendingDraw = true;
        setImmediate(() => {
            this.deps.events.emit('invalidateControlRender', this.controlId);
            this.#pendingDraw = false;
        });
    }, {
        before: false,
        after: true,
        wait: 10,
        maxWait: 20,
    });
    #pendingDraw = false;
}
//# sourceMappingURL=ControlBase.js.map