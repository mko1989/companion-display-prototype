import { EntityModelType, EntitySupportedChildGroupDefinition, SomeEntityModel, SomeReplaceableEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import { ControlEntityList } from './EntityList.js';
import type { FeedbackStyleBuilder } from './FeedbackStyleBuilder.js';
import type { ButtonStyleProperties } from '@companion-app/shared/Model/StyleModel.js';
import type { InternalVisitor } from '../../Internal/Types.js';
import type { ClientEntityDefinition } from '@companion-app/shared/Model/EntityDefinitionModel.js';
import type { InstanceDefinitionsForEntity, InternalControllerForEntity, ModuleHostForEntity } from './Types.js';
export declare class ControlEntityInstance {
    #private;
    /**
     * Get the id of this action instance
     */
    get id(): string;
    get disabled(): boolean;
    get definitionId(): string;
    get type(): EntityModelType;
    /**
     * Get the upgrade index of this entity.
     * This _should_ always be defined now, but it may be msising for older entities
     *
     * Prior to 4.0, this was only stored for entities which were awaiting an upgrade.
     * Since 4.0, this should always be set.
     */
    get upgradeIndex(): number | undefined;
    /**
     * Get the id of the connection this action belongs to
     */
    get connectionId(): string;
    /**
     * Get a reference to the options for this action
     * Note: This must not be a copy, but the raw object
     */
    get rawOptions(): Record<string, any>;
    get feedbackValue(): any;
    get localVariableName(): string | null;
    get rawLocalVariableName(): string | null;
    /**
     * @param instanceDefinitions
     * @param internalModule
     * @param moduleHost
     * @param controlId - id of the control
     * @param data
     * @param isCloned Whether this is a cloned instance and should generate new ids
     */
    constructor(instanceDefinitions: InstanceDefinitionsForEntity, internalModule: InternalControllerForEntity, moduleHost: ModuleHostForEntity, controlId: string, data: SomeEntityModel, isCloned: boolean);
    getSupportedChildGroupDefinitions(): EntitySupportedChildGroupDefinition[];
    /**
     * Inform the instance of a removed/disabled entity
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
     * Set whether this entity is enabled
     */
    setEnabled(enabled: boolean): void;
    /**
     * Set the headline for this entity
     */
    setHeadline(headline: string): void;
    /**
     * Set the connection of this entity
     */
    setConnectionId(connectionId: string | number): void;
    /**
     * Set whether this feedback is inverted
     */
    setInverted(isInverted: boolean): void;
    /**
     * Set the variable name for this feedback
     */
    setVariableName(variableName: string): void;
    /**
     * Set the options for this entity
     */
    setOptions(options: Record<string, any>): void;
    /**
     * Set the upgradeIndex for this entity or throw an error if it is already set
     */
    setMissingUpgradeIndex(upgradeIndex: number): void;
    /**
     * Learn the options for an entity, by asking the connection for the current values
     */
    learnOptions(): Promise<boolean>;
    /**
     * Set an option for this entity
     */
    setOption(key: string, value: any): void;
    getEntityDefinition(): ClientEntityDefinition | undefined;
    /**
     * Update an style property for a boolean feedback
     * @param key the key/name of the property
     * @param value the new value
     * @returns success
     */
    setStyleValue(key: string, value: any): boolean;
    /**
     * Update the selected style properties for a boolean feedback
     * @param selected the properties to be selected
     * @param baseStyle Style of the button without feedbacks applied
     * @returns success
     * @access public
     */
    setStyleSelection(selected: string[], baseStyle: ButtonStyleProperties): boolean;
    /**
     * Find a child entity by id
     */
    findChildById(id: string): ControlEntityInstance | undefined;
    /**
     * Find the index of a child action, and the parent list
     */
    findParentAndIndex(id: string): {
        parent: ControlEntityList;
        index: number;
        item: ControlEntityInstance;
    } | undefined;
    /**
     * Add a child entity to this entity
     */
    addChild(groupId: string, entityModel: SomeEntityModel): ControlEntityInstance;
    /**
     * Remove a child entity
     */
    removeChild(id: string): ControlEntityInstance | undefined;
    /**
     * Duplicate a child entity
     */
    duplicateChild(id: string): ControlEntityInstance | undefined;
    /**
     * Push a child entity to the list
     * Note: this is used when moving an entity from a different parent. Lifecycle is not managed
     */
    pushChild(entity: ControlEntityInstance, groupId: string, index: number): void;
    /**
     * Check if this list can accept a provided entity
     */
    canAcceptChild(groupId: string, entity: ControlEntityInstance): boolean;
    /**
     * Recursively get all the child entities
     */
    getAllChildren(): ControlEntityInstance[];
    /**
     * Recursively get all the child entities
     */
    getChildren(groupId: string): ControlEntityList | undefined;
    /**
     * Cleanup and forget any children belonging to the given connection
     */
    forgetChildrenForConnection(connectionId: string): boolean;
    /**
     * Prune all entities referencing unknown conncetions
     * Doesn't do any cleanup, as it is assumed that the connection has not been running
     */
    verifyChildConnectionIds(knownConnectionIds: Set<string>): boolean;
    /**
     * Replace portions of the action with an updated version
     */
    replaceProps(newProps: SomeReplaceableEntityModel, skipNotifyModule?: boolean): void;
    /**
     * Visit any references in the current action
     */
    visitReferences(visitor: InternalVisitor): void;
    asEntityModel(deep?: boolean): SomeEntityModel;
    /**
     * Clear cached values for any feedback belonging to the given connection
     * @returns Whether a value was changed
     */
    clearCachedValueForConnectionId(connectionId: string): boolean;
    /**
     * Get the value of this feedback as a boolean
     */
    getBooleanFeedbackValue(): boolean;
    /**
     * Apply the unparsed style for the feedbacks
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
     * If this is the user value feedback, set the value
     */
    setUserValue(value: any): void;
    getUserValue(): any;
    /**
     * Get all the connection ids that are enabled
     */
    getAllEnabledConnectionIds(connectionIds: Set<string>): void;
}
export declare function isInternalLogicFeedback(entity: ControlEntityInstance): boolean;
export declare function isInternalUserValueFeedback(entity: ControlEntityInstance): boolean;
