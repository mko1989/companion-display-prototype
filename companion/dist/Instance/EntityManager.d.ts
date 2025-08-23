import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import type { HostToModuleEventsV0, ModuleToHostEventsV0 } from '@companion-module/base/dist/host-api/api.js';
import { EntityModelType } from '@companion-app/shared/Model/EntityModel.js';
import type { IpcWrapper } from '@companion-module/base/dist/host-api/ipc-wrapper.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { ClientEntityDefinition } from '@companion-app/shared/Model/EntityDefinitionModel.js';
import type { OptionsObject } from '@companion-module/base/dist/util.js';
/**
 * This class is responsible for managing the entities that are tracked by the module
 * With this, it will ensure that the entities are run through the upgrade scripts as needed, and also
 * have the options parsed (by as much as companion supports) before being sent to the module for subscription callbacks
 */
export declare class InstanceEntityManager {
    #private;
    constructor(ipcWrapper: IpcWrapper<HostToModuleEventsV0, ModuleToHostEventsV0>, controlsController: ControlsController, connectionId: string);
    /**
     * Start the processing of entities in the manager.
     * This should be called when the module is ready to start processing entities, and will trigger any queued entities.
     */
    start(currentUpgradeIndex: number): void;
    /**
     * Destroy the entity manager, clearing all entities and aborting any pending processing.
     * Cleanup is not performed, it is assumed that the module is no longer running.
     */
    destroy(): void;
    /**
     * Track an entity in the manager.
     * This will ensure that the entity is processed and sent to the module for subscription callbacks.
     * If the entity already exists, it will be replaced and the new entity will be processed as needed.
     */
    trackEntity(entity: ControlEntityInstance, controlId: string): void;
    /**
     * Forget an entity in the manager.
     * This will remove the entity from the manager and abort any pending processing.
     */
    forgetEntity(entityId: string): void;
    /**
     * Resend all tracked feedback entities to the module.
     * This will mark all feedbacks as unloaded, so that they are re-sent to the module.
     * This is intended to be used when the top-bar setting changes, as the dimensions reported to the module will change.
     */
    resendFeedbacks(): void;
    /**
     * Parse any variables in the options object for an entity.
     * Note: this will drop any options that are not defined in the entity definition.
     */
    parseOptionsObject(entityDefinition: ClientEntityDefinition | undefined, options: OptionsObject, controlId: string): {
        parsedOptions: OptionsObject;
        referencedVariableIds: Set<string>;
    };
    /**
     * Inform the entity manager that some variables have changed.
     * This will cause any entities that reference those variables to be re-parsed and sent to the module.
     */
    onVariablesChanged(variableIds: Set<string>): void;
    /**
     * Inform the entity manager that the entity definitions have changed.
     * This will cause all entities of the given type to be invalidated, so that they can be re-parsed with the new definitions.
     * Future: it would be better for this to do some diffing or be more granular, but for now this is sufficient.
     */
    onEntityDefinitionsChanged(entityType: EntityModelType): void;
}
