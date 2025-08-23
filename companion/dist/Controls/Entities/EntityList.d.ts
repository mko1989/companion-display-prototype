import { EntityModelType, EntityOwner, EntitySupportedChildGroupDefinition, SomeEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import { ControlEntityInstance } from './EntityInstance.js';
import type { FeedbackStyleBuilder } from './FeedbackStyleBuilder.js';
import type { InstanceDefinitionsForEntity, InternalControllerForEntity, ModuleHostForEntity } from './Types.js';
export type ControlEntityListDefinition = Pick<EntitySupportedChildGroupDefinition, 'type' | 'feedbackListType'>;
export declare class ControlEntityList {
    #private;
    get ownerId(): EntityOwner | null;
    get listDefinition(): ControlEntityListDefinition;
    constructor(instanceDefinitions: InstanceDefinitionsForEntity, internalModule: InternalControllerForEntity, moduleHost: ModuleHostForEntity, controlId: string, ownerId: EntityOwner | null, listDefinition: ControlEntityListDefinition);
    /**
     * Recursively get all the entities
     */
    getAllEntities(): ControlEntityInstance[];
    /**
     * Get the entities directly contained in this list
     */
    getDirectEntities(): ControlEntityInstance[];
    /**
     * Initialise from storage
     * @param entities
     * @param skipSubscribe Whether to skip calling subscribe for the new entities
     * @param isCloned Whether this is a cloned instance
     */
    loadStorage(entities: SomeEntityModel[], skipSubscribe: boolean, isCloned: boolean): void;
    /**
     * Inform the instance of any removed/disabled entities
     * @access public
     */
    cleanup(): void;
    /**
     * Inform the instance of an updated entity
     * @param recursive whether to call recursively
     * @param onlyType If set, only re-subscribe entities of this type
     * @param onlyConnectionId If set, only re-subscribe entities for this connection
     */
    subscribe(recursive: boolean, onlyType?: EntityModelType, onlyConnectionId?: string): void;
    /**
     * Find a child entity by id
     */
    findById(id: string): ControlEntityInstance | undefined;
    /**
     * Find the index of a child entity, and the parent list
     */
    findParentAndIndex(id: string): {
        parent: ControlEntityList;
        index: number;
        item: ControlEntityInstance;
    } | undefined;
    /**
     * Add a child entity to this entity
     * @param entityModel
     * @param isCloned Whether this is a cloned instance
     */
    addEntity(entityModel: SomeEntityModel, isCloned?: boolean): ControlEntityInstance;
    /**
     * Remove a child entity
     */
    removeEntity(id: string): ControlEntityInstance | undefined;
    /**
     * Reorder an entity directly in in the list
     */
    moveEntity(oldIndex: number, newIndex: number): void;
    /**
     * Pop an entity from the list
     * Note: this is used when moving an entity to a different parent. Lifecycle is not managed
     */
    popEntity(index: number): ControlEntityInstance | undefined;
    /**
     * Push an entity to the list
     * Note: this is used when moving an entity from a different parent. Lifecycle is not managed
     */
    pushEntity(entity: ControlEntityInstance, index: number): void;
    /**
     * Check if this list can accept a specified entity
     */
    canAcceptEntity(entity: ControlEntityInstance): boolean;
    /**
     * Duplicate an entity
     */
    duplicateEntity(id: string): ControlEntityInstance | undefined;
    /**
     * Cleanup and forget any children belonging to the given connection
     */
    forgetForConnection(connectionId: string): boolean;
    /**
     * Prune all entities referencing unknown conncetions
     * Doesn't do any cleanup, as it is assumed that the connection has not been running
     */
    verifyConnectionIds(knownConnectionIds: Set<string>): boolean;
    clearCachedValueForConnectionId(connectionId: string): boolean;
    /**
     * Get the value of this feedback as a boolean
     */
    getBooleanFeedbackValue(): boolean;
    getChildBooleanFeedbackValues(): boolean[];
    /**
     * Get the unparsed style for the feedbacks
     * Note: Does not clone the style
     */
    buildFeedbackStyle(styleBuilder: FeedbackStyleBuilder): void;
    /**
     * Update the feedbacks on the button with new values
     * @param connectionId The instance the feedbacks are for
     * @param newValues The new feedback values
     */
    updateFeedbackValues(connectionId: string, newValues: Record<string, any>): ControlEntityInstance[];
    /**
     * Get all the connection ids that are enabled
     */
    getAllEnabledConnectionIds(connectionIds: Set<string>): void;
    setVariableValue(name: string, value: any): boolean;
}
