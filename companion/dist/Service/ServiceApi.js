import EventEmitter from 'events';
export class ServiceApi extends EventEmitter {
    #appInfo;
    #pageStore;
    #controlController;
    #surfaceController;
    #variablesController;
    #graphicsController;
    get appInfo() {
        return this.#appInfo;
    }
    constructor(appInfo, pageStore, controlController, surfaceController, variablesController, graphicsController) {
        super();
        this.#appInfo = appInfo;
        this.#pageStore = pageStore;
        this.#controlController = controlController;
        this.#surfaceController = surfaceController;
        this.#variablesController = variablesController;
        this.#graphicsController = graphicsController;
        this.#controlController.actionRecorder.on('action_recorder_is_running', (...args) => {
            this.emit('action_recorder_is_running', ...args);
        });
        this.#variablesController.values.on('variables_changed', (...args) => {
            this.emit('variables_changed', ...args);
        });
        this.#variablesController.custom.on('custom_variable_definition_changed', (...args) => {
            this.emit('custom_variable_definition_changed', ...args);
        });
    }
    /**
     * Set the value of a custom variable
     * @param name
     * @param value
     * @returns Failure reason, if any
     */
    setCustomVariableValue(name, value) {
        return this.#variablesController.custom.setValue(name, value);
    }
    /**
     * Get the value of a custom variable
     * @param name
     * @returns The value of the variable
     */
    getCustomVariableValue(name) {
        return this.#variablesController.custom.getValue(name);
    }
    /**
     * Get the description of a custom variable
     * @param name
     * @returns The description of the variable
     */
    getCustomVariableDescription(name) {
        return this.#variablesController.custom.getVariableDescription(name);
    }
    /**
     * Get the value of a connection variable
     * @param connectionLabel
     * @param variableName
     * @returns The value of the variable
     */
    getConnectionVariableValue(connectionLabel, variableName) {
        return this.#variablesController.values.getVariableValue(connectionLabel, variableName);
    }
    /**
     * Get the description of a connection variable
     * @param connectionLabel
     * @param variableName
     * @returns The description of the variable
     */
    getConnectionVariableDescription(connectionLabel, variableName) {
        return this.#variablesController.definitions.getVariableLabel(connectionLabel, variableName);
    }
    /**
     * Get the a connections defined variable names
     * @param connectionLabel
     * @returns Array of defined variable names
     */
    getConnectionVariableDefinitions(connectionLabel) {
        return this.#variablesController.values.getVariableDefinitions(connectionLabel);
    }
    /**
     * Get the a defined custom variable names
     * @returns Array of defined variable names
     */
    getCustomVariableDefinitions() {
        return this.#variablesController.values.getVariableDefinitions('custom');
    }
    async triggerRescanForSurfaces() {
        await this.#surfaceController.triggerRefreshDevices();
    }
    /**
     * Get the if of the control at the given page and bank index
     */
    getControlIdAtOldBankIndex(page, bank) {
        return this.#pageStore.getControlIdAtOldBankIndex(page, bank);
    }
    /**
     * Get the id of the control at the given location
     */
    getControlIdAt(location) {
        return this.#pageStore.getControlIdAt(location);
    }
    pressControl(controlId, pressed, surfaceId) {
        return this.#controlController.pressControl(controlId, pressed, surfaceId);
    }
    rotateControl(controlId, direction, surfaceId) {
        return this.#controlController.rotateControl(controlId, direction, surfaceId);
    }
    getControl(controlId) {
        const control = this.#controlController.getControl(controlId);
        if (!control)
            return null;
        return {
            controlId,
            setCurrentStep: control.supportsActionSets ? (step) => control.actionSets.stepMakeCurrent(step) : undefined,
            getDrawStyle: control.supportsStyle ? () => control.getDrawStyle() : undefined,
            setStyleFields: control.supportsStyle ? (diff) => control.styleSetFields(diff) : undefined,
        };
    }
    /**
     * Get the page id for a given page number
     */
    getPageIdForNumber(pageNumber) {
        return this.#pageStore.getPageInfo(pageNumber)?.id ?? null;
    }
    getPageNumberForId(pageId) {
        return this.#pageStore.getPageNumber(pageId);
    }
    getFirstPageId() {
        return this.#pageStore.getFirstPageId();
    }
    surfaceSetPage(surfaceId, pageId) {
        this.#surfaceController.devicePageSet(surfaceId, pageId);
    }
    surfacePageUp(surfaceId) {
        this.#surfaceController.devicePageUp(surfaceId);
    }
    surfacePageDown(surfaceId) {
        this.#surfaceController.devicePageDown(surfaceId);
    }
    getCachedRenderOrGeneratePlaceholder(location) {
        return this.#graphicsController.getCachedRenderOrGeneratePlaceholder(location);
    }
    actionRecorderDiscardActions() {
        this.#controlController.actionRecorder.discardActions();
    }
    actionRecorderSetRecording(isRunning) {
        this.#controlController.actionRecorder.setRecording(isRunning);
    }
    actionRecorderGetSession() {
        return this.#controlController.actionRecorder.getSession();
    }
}
//# sourceMappingURL=ServiceApi.js.map