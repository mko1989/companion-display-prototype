import { EntityModelType, FeedbackEntitySubType, } from '@companion-app/shared/Model/EntityModel.js';
import { ControlEntityInstance } from './EntityInstance.js';
import { clamp } from '../../Resources/Util.js';
import { canAddEntityToFeedbackList } from '@companion-app/shared/Entity.js';
export class ControlEntityList {
    #instanceDefinitions;
    #internalModule;
    #moduleHost;
    /**
     * Id of the control this belongs to
     */
    #controlId;
    #ownerId;
    #listDefinition;
    #entities = [];
    get ownerId() {
        return this.#ownerId;
    }
    get listDefinition() {
        return this.#listDefinition;
    }
    constructor(instanceDefinitions, internalModule, moduleHost, controlId, ownerId, listDefinition) {
        this.#instanceDefinitions = instanceDefinitions;
        this.#internalModule = internalModule;
        this.#moduleHost = moduleHost;
        this.#controlId = controlId;
        this.#ownerId = ownerId;
        this.#listDefinition = listDefinition;
    }
    /**
     * Recursively get all the entities
     */
    getAllEntities() {
        return this.#entities.flatMap((e) => [e, ...e.getAllChildren()]);
    }
    /**
     * Get the entities directly contained in this list
     */
    getDirectEntities() {
        return this.#entities;
    }
    /**
     * Initialise from storage
     * @param entities
     * @param skipSubscribe Whether to skip calling subscribe for the new entities
     * @param isCloned Whether this is a cloned instance
     */
    loadStorage(entities, skipSubscribe, isCloned) {
        // Inform modules of entity cleanup
        for (const entity of this.#entities) {
            entity.cleanup();
        }
        // TODO - validate that the entities are of the correct type
        this.#entities =
            entities?.map?.((entity) => new ControlEntityInstance(this.#instanceDefinitions, this.#internalModule, this.#moduleHost, this.#controlId, entity, !!isCloned)) || [];
        if (!skipSubscribe) {
            this.subscribe(true);
        }
    }
    /**
     * Inform the instance of any removed/disabled entities
     * @access public
     */
    cleanup() {
        for (const entity of this.#entities) {
            entity.cleanup();
        }
    }
    /**
     * Inform the instance of an updated entity
     * @param recursive whether to call recursively
     * @param onlyType If set, only re-subscribe entities of this type
     * @param onlyConnectionId If set, only re-subscribe entities for this connection
     */
    subscribe(recursive, onlyType, onlyConnectionId) {
        for (const entity of this.#entities) {
            entity.subscribe(recursive, onlyType, onlyConnectionId);
        }
    }
    /**
     * Find a child entity by id
     */
    findById(id) {
        for (const entity of this.#entities) {
            if (entity.id === id)
                return entity;
            const found = entity.findChildById(id);
            if (found)
                return found;
        }
        return undefined;
    }
    /**
     * Find the index of a child entity, and the parent list
     */
    findParentAndIndex(id) {
        const index = this.#entities.findIndex((fb) => fb.id === id);
        if (index !== -1) {
            return { parent: this, index, item: this.#entities[index] };
        }
        for (const entity of this.#entities) {
            const found = entity.findParentAndIndex(id);
            if (found)
                return found;
        }
        return undefined;
    }
    /**
     * Add a child entity to this entity
     * @param entityModel
     * @param isCloned Whether this is a cloned instance
     */
    addEntity(entityModel, isCloned) {
        const newEntity = new ControlEntityInstance(this.#instanceDefinitions, this.#internalModule, this.#moduleHost, this.#controlId, entityModel, !!isCloned);
        // TODO - should this log and return instead of throw?
        if (!this.canAcceptEntity(newEntity))
            throw new Error('EntityList cannot accept this type of entity');
        this.#entities.push(newEntity);
        return newEntity;
    }
    /**
     * Remove a child entity
     */
    removeEntity(id) {
        const index = this.#entities.findIndex((entity) => entity.id === id);
        if (index !== -1) {
            const entity = this.#entities[index];
            this.#entities.splice(index, 1);
            entity.cleanup();
            return entity;
        }
        for (const entity of this.#entities) {
            const removed = entity.removeChild(id);
            if (removed)
                return removed;
        }
        return undefined;
    }
    /**
     * Reorder an entity directly in in the list
     */
    moveEntity(oldIndex, newIndex) {
        oldIndex = clamp(oldIndex, 0, this.#entities.length);
        newIndex = clamp(newIndex, 0, this.#entities.length);
        if (oldIndex < newIndex)
            newIndex -= 1;
        this.#entities.splice(newIndex, 0, ...this.#entities.splice(oldIndex, 1));
    }
    /**
     * Pop an entity from the list
     * Note: this is used when moving an entity to a different parent. Lifecycle is not managed
     */
    popEntity(index) {
        const entity = this.#entities[index];
        if (!entity)
            return undefined;
        this.#entities.splice(index, 1);
        return entity;
    }
    /**
     * Push an entity to the list
     * Note: this is used when moving an entity from a different parent. Lifecycle is not managed
     */
    pushEntity(entity, index) {
        if (!this.canAcceptEntity(entity))
            throw new Error('EntityList cannot accept this type of entity');
        index = clamp(index, 0, this.#entities.length);
        this.#entities.splice(index, 0, entity);
    }
    /**
     * Check if this list can accept a specified entity
     */
    canAcceptEntity(entity) {
        if (this.#listDefinition.type !== entity.type)
            return false;
        // If a feedback list, check that the feedback is of the correct type
        if (this.#listDefinition.type === EntityModelType.Feedback) {
            const feedbackDefinition = entity.getEntityDefinition();
            if (!feedbackDefinition ||
                !canAddEntityToFeedbackList(this.#listDefinition.feedbackListType ?? null, feedbackDefinition))
                return false;
        }
        return true;
    }
    /**
     * Duplicate an entity
     */
    duplicateEntity(id) {
        const entityIndex = this.#entities.findIndex((entity) => entity.id === id);
        if (entityIndex !== -1) {
            const entityModel = this.#entities[entityIndex].asEntityModel(true);
            const newEntity = new ControlEntityInstance(this.#instanceDefinitions, this.#internalModule, this.#moduleHost, this.#controlId, entityModel, true);
            this.#entities.splice(entityIndex + 1, 0, newEntity);
            newEntity.subscribe(true);
            return newEntity;
        }
        for (const entity of this.#entities) {
            const newAction = entity.duplicateChild(id);
            if (newAction)
                return newAction;
        }
        return undefined;
    }
    /**
     * Cleanup and forget any children belonging to the given connection
     */
    forgetForConnection(connectionId) {
        let changed = false;
        this.#entities = this.#entities.filter((entity) => {
            if (entity.connectionId === connectionId) {
                changed = true;
                entity.cleanup();
                return false;
            }
            else {
                changed = entity.forgetChildrenForConnection(connectionId) || changed;
                return true;
            }
        });
        return changed;
    }
    /**
     * Prune all entities referencing unknown conncetions
     * Doesn't do any cleanup, as it is assumed that the connection has not been running
     */
    verifyConnectionIds(knownConnectionIds) {
        // Clean out actions
        const entitiesLength = this.#entities.length;
        this.#entities = this.#entities.filter((entity) => !!entity && knownConnectionIds.has(entity.connectionId));
        let changed = this.#entities.length !== entitiesLength;
        for (const entity of this.#entities) {
            if (entity.verifyChildConnectionIds(knownConnectionIds)) {
                changed = true;
            }
        }
        return changed;
    }
    clearCachedValueForConnectionId(connectionId) {
        let changed = false;
        for (const entity of this.#entities) {
            if (entity.clearCachedValueForConnectionId(connectionId))
                changed = true;
        }
        return changed;
    }
    /**
     * Get the value of this feedback as a boolean
     */
    getBooleanFeedbackValue() {
        if (this.#listDefinition.type !== EntityModelType.Feedback ||
            this.#listDefinition.feedbackListType !== FeedbackEntitySubType.Boolean)
            throw new Error('ControlEntityList is not boolean feedbacks');
        let result = true;
        for (const entity of this.#entities) {
            if (entity.disabled)
                continue;
            result = result && entity.getBooleanFeedbackValue();
        }
        return result;
    }
    getChildBooleanFeedbackValues() {
        if (this.#listDefinition.type !== EntityModelType.Feedback ||
            this.#listDefinition.feedbackListType !== FeedbackEntitySubType.Boolean)
            throw new Error('ControlEntityList is not boolean feedbacks');
        const values = [];
        for (const entity of this.#entities) {
            if (entity.disabled)
                continue;
            values.push(entity.getBooleanFeedbackValue());
        }
        return values;
    }
    /**
     * Get the unparsed style for the feedbacks
     * Note: Does not clone the style
     */
    buildFeedbackStyle(styleBuilder) {
        if (this.#listDefinition.type !== EntityModelType.Feedback || !!this.#listDefinition.feedbackListType)
            throw new Error('ControlEntityList is not style feedbacks');
        // Note: We don't need to consider children of the feedbacks here, as that can only be from boolean feedbacks which are handled by the `getBooleanValue`
        for (const entity of this.#entities) {
            entity.buildFeedbackStyle(styleBuilder);
        }
    }
    /**
     * Update the feedbacks on the button with new values
     * @param connectionId The instance the feedbacks are for
     * @param newValues The new feedback values
     */
    updateFeedbackValues(connectionId, newValues) {
        const changed = [];
        for (const entity of this.#entities) {
            changed.push(...entity.updateFeedbackValues(connectionId, newValues));
        }
        return changed;
    }
    /**
     * Get all the connection ids that are enabled
     */
    getAllEnabledConnectionIds(connectionIds) {
        for (const entity of this.#entities) {
            entity.getAllEnabledConnectionIds(connectionIds);
        }
    }
    // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
    setVariableValue(name, value) {
        if (!name)
            return false;
        for (const entity of this.getAllEntities()) {
            if (entity.rawLocalVariableName === name) {
                entity.setUserValue(value);
                return true;
            }
        }
        return false;
    }
}
//# sourceMappingURL=EntityList.js.map