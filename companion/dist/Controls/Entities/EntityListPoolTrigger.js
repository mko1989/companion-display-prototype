import { EntityModelType, FeedbackEntitySubType, } from '@companion-app/shared/Model/EntityModel.js';
import { ControlEntityListPoolBase } from './EntityListPoolBase.js';
export class ControlEntityListPoolTrigger extends ControlEntityListPoolBase {
    #feedbacks;
    #actions;
    #localVariables;
    constructor(props) {
        super(props);
        this.#feedbacks = this.createEntityList({
            type: EntityModelType.Feedback,
            feedbackListType: FeedbackEntitySubType.Boolean,
        });
        this.#actions = this.createEntityList({ type: EntityModelType.Action });
        this.#localVariables = this.createEntityList({
            type: EntityModelType.Feedback,
            feedbackListType: FeedbackEntitySubType.Value,
        });
    }
    loadStorage(storage, skipSubscribe, isImport) {
        this.#feedbacks.loadStorage(storage.condition || [], skipSubscribe, isImport);
        this.#actions.loadStorage(storage.actions || [], skipSubscribe, isImport);
        this.#localVariables.loadStorage(storage.localVariables || [], skipSubscribe, isImport);
    }
    /**
     * Get the value from all feedbacks as a single boolean
     */
    checkConditionValue() {
        return this.#feedbacks.getBooleanFeedbackValue();
    }
    /**
     * Get direct the feedback instances
     */
    getFeedbackEntities() {
        return this.#feedbacks.getDirectEntities();
    }
    getLocalVariableEntities() {
        return this.#localVariables.getDirectEntities();
    }
    /**
     * Get direct the action instances
     */
    getActionEntities() {
        return this.#actions.getDirectEntities();
    }
    getEntityList(listId) {
        if (listId === 'feedbacks')
            return this.#feedbacks;
        if (listId === 'trigger_actions')
            return this.#actions;
        if (listId === 'local-variables')
            return this.#localVariables;
        return undefined;
    }
    getAllEntityLists() {
        return [this.#feedbacks, this.#actions, this.#localVariables];
    }
    /**
     * Update the feedbacks on the button with new values
     * @param connectionId The instance the feedbacks are for
     * @param newValues The new feedback values
     */
    updateFeedbackValues(connectionId, newValues) {
        this.#actions.updateFeedbackValues(connectionId, newValues);
        const changedVariableEntities = this.#localVariables.updateFeedbackValues(connectionId, newValues);
        if (this.#feedbacks.updateFeedbackValues(connectionId, newValues).length > 0) {
            this.invalidateControl();
        }
        this.tryTriggerLocalVariablesChanged(...changedVariableEntities);
    }
}
//# sourceMappingURL=EntityListPoolTrigger.js.map