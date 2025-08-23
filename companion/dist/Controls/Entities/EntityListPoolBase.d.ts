import { Logger } from '../../Log/Controller.js';
import { EntityModelType, EntityOwner, SomeEntityModel, SomeReplaceableEntityModel, type SomeSocketEntityLocation } from '@companion-app/shared/Model/EntityModel.js';
import { type ControlEntityInstance } from './EntityInstance.js';
import { ControlEntityList, ControlEntityListDefinition } from './EntityList.js';
import type { ModuleHost } from '../../Instance/Host.js';
import type { InternalController } from '../../Internal/Controller.js';
import type { InstanceDefinitionsForEntity } from './Types.js';
import type { ButtonStyleProperties } from '@companion-app/shared/Model/StyleModel.js';
import type { CompanionVariableValues } from '@companion-module/base';
import type { VariablesValues } from '../../Variables/Values.js';
export interface ControlEntityListPoolProps {
    instanceDefinitions: InstanceDefinitionsForEntity;
    internalModule: InternalController;
    moduleHost: ModuleHost;
    variableValues: VariablesValues;
    controlId: string;
    commitChange: (redraw?: boolean) => void;
    invalidateControl: () => void;
}
export declare abstract class ControlEntityListPoolBase {
    #private;
    /**
     * The logger
     */
    protected readonly logger: Logger;
    protected readonly controlId: string;
    /**
     * Commit changes to the database and disk
     */
    protected readonly commitChange: (redraw?: boolean) => void;
    /**
     * Trigger a redraw/invalidation of the control
     */
    protected readonly invalidateControl: () => void;
    protected constructor(props: ControlEntityListPoolProps);
    protected createEntityList(listDefinition: ControlEntityListDefinition): ControlEntityList;
    protected tryTriggerLocalVariablesChanged(...entitiesOrNames: (ControlEntityInstance | string | null)[]): void;
    /**
     * Remove any tracked state for a connection
     */
    clearConnectionState(connectionId: string): void;
    /**
     * Prepare this control for deletion
     * @access public
     */
    destroy(): void;
    protected abstract getEntityList(listId: SomeSocketEntityLocation): ControlEntityList | undefined;
    protected abstract getAllEntityLists(): ControlEntityList[];
    abstract getLocalVariableEntities(): ControlEntityInstance[];
    getLocalVariableValues(): CompanionVariableValues;
    /**
     * Find an entity by its id
     * This will search all entity lists and through all child
     * @param id the id of the entity to find
     * @returns The entity instance if found, or undefined
     */
    findEntityById(id: string): ControlEntityInstance | undefined;
    /**
     * Recursively get all the entities
     */
    getAllEntities(): ControlEntityInstance[];
    /**
     *
     * @param listId
     * @returns
     */
    getAllEntitiesInList(listId: SomeSocketEntityLocation, recursive?: boolean): ControlEntityInstance[];
    /**
     * Re-trigger 'subscribe' for all entities
     * This should be used when something has changed which will require all feedbacks to be re-run
     * @param onlyType If set, only re-subscribe entities of this type
     * @param onlyConnectionId If set, only re-subscribe entities for this connection
     */
    resubscribeEntities(onlyType?: EntityModelType, onlyConnectionId?: string): void;
    /**
     * Add an entity to this control
     * @param entityModel the item to add
     * @param ownerId the ids of parent entity that this entity should be added as a child of
     */
    entityAdd(listId: SomeSocketEntityLocation, ownerId: EntityOwner | null, ...entityModels: SomeEntityModel[]): boolean;
    /**
     * Duplicate an feedback on this control
     */
    entityDuplicate(listId: SomeSocketEntityLocation, id: string): boolean;
    /**
     * Enable or disable an entity
     */
    entityEnabled(listId: SomeSocketEntityLocation, id: string, enabled: boolean): boolean;
    /**
     * Set headline for the entity
     */
    entityHeadline(listId: SomeSocketEntityLocation, id: string, headline: string): boolean;
    /**
     * Learn the options for a feedback, by asking the instance for the current values
     */
    entityLearn(listId: SomeSocketEntityLocation, id: string): Promise<boolean>;
    /**
     * Remove an entity from this control
     */
    entityRemove(listId: SomeSocketEntityLocation, id: string): boolean;
    /**
     * Move an entity within the hierarchy
     * @param moveListId the id of the list to move the entity from
     * @param moveEntityId the id of the entity to move
     * @param newOwnerId the target new owner of the entity
     * @param newListId the id of the list to move the entity to
     * @param newIndex the target index of the entity
     */
    entityMoveTo(moveListId: SomeSocketEntityLocation, moveEntityId: string, newOwnerId: EntityOwner | null, newListId: SomeSocketEntityLocation, newIndex: number): boolean;
    /**
     * Replace a feedback with an updated version
     */
    entityReplace(newProps: SomeReplaceableEntityModel, skipNotifyModule?: boolean): ControlEntityInstance | undefined;
    /**
     * Replace all the entities in a list
     * @param listId the list to update
     * @param newEntities entities to populate
     */
    entityReplaceAll(listId: SomeSocketEntityLocation, entities: SomeEntityModel[]): boolean;
    /**
     * Update an option for an entity
     * @param id the id of the entity
     * @param key the key/name of the property
     * @param value the new value
     */
    entrySetOptions(listId: SomeSocketEntityLocation, id: string, key: string, value: any): boolean;
    /**
     * Set a new connection instance for an entity
     * @param id the id of the entity
     * @param connectionId the id of the new connection
     */
    entitySetConnection(listId: SomeSocketEntityLocation, id: string, connectionId: string | number): boolean;
    /**
     * Set whether a boolean feedback should be inverted
     * @param id the id of the entity
     * @param isInverted the new value
     */
    entitySetInverted(listId: SomeSocketEntityLocation, id: string, isInverted: boolean): boolean;
    /**
     * Set the local variable name for an entity
     * @param listId The list the entity is in
     * @param id The id of the entity
     * @param name The new name for the variable
     */
    entitySetVariableName(listId: SomeSocketEntityLocation, id: string, name: string): boolean;
    /**
     * Set the variable value for an entity, if this is a user local variable
     * @param listId The list the entity is in
     * @param id The id of the entity
     * @param value The new value for the variable
     */
    entitySetVariableValue(listId: SomeSocketEntityLocation, id: string, value: any): boolean;
    /**
     * Update the selected style properties for a boolean feedback
     * @param id the id of the entity
     * @param selected the properties to be selected
     */
    entitySetStyleSelection(listId: SomeSocketEntityLocation, baseStyle: ButtonStyleProperties, id: string, selected: string[]): boolean;
    /**
     * Update an style property for a boolean feedback
     * @param id the id of the entity
     * @param key the key/name of the property
     * @param value the new value
     */
    entitySetStyleValue(listId: SomeSocketEntityLocation, id: string, key: string, value: any): boolean;
    /**
     * Remove any entities referencing a specified connectionId
     */
    forgetConnection(connectionId: string): void;
    /**
     * Prune all actions/feedbacks referencing unknown conncetions
     * Doesn't do any cleanup, as it is assumed that the connection has not been running
     */
    verifyConnectionIds(knownConnectionIds: Set<string>): void;
    /**
     * Update the feedbacks on the button with new values
     * @param connectionId The instance the feedbacks are for
     * @param newValues The new feedback values
     */
    abstract updateFeedbackValues(connectionId: string, newValues: Record<string, any>): void;
    /**
     * Get all the connectionIds for actions and feedbacks which are active
     */
    getAllEnabledConnectionIds(): Set<string>;
}
