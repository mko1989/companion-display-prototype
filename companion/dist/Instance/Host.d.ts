import { InstanceModuleWrapperDependencies, SocketEventsHandler } from './Wrapper.js';
import type { InstanceModules } from './Modules.js';
import type { ConnectionConfigStore } from './ConnectionConfigStore.js';
import type { SomeEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import { CompanionOptionValues } from '@companion-module/base';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
interface ModuleChildTargetState {
    label: string;
    moduleId: string;
    moduleVersionId: string | null;
}
export declare class ModuleHost {
    #private;
    constructor(deps: InstanceModuleWrapperDependencies, modules: InstanceModules, connectionConfigStore: ConnectionConfigStore);
    /**
     * Get a handle to an active instance
     */
    getChild(connectionId: string, allowInitialising?: boolean): SocketEventsHandler | undefined;
    /**
     * Resend feedbacks to all active instances.
     * This will trigger a subscribe call for each feedback
     */
    resubscribeAllFeedbacks(): void;
    /**
     * Send a list of changed variables to all active instances.
     * This will trigger feedbacks using variables to be rechecked
     */
    onVariablesChanged(all_changed_variables_set: Set<string>): void;
    /**
     * Stop all running instances
     */
    queueStopAllConnections(): Promise<void>;
    /**
     * Update the logger label for a child process
     */
    updateChildLabel(connectionId: string, label: string): void;
    /**
     * Start or restart an instance process
     */
    queueUpdateConnectionState(connectionId: string, targetState: ModuleChildTargetState | null, forceRestart: boolean): void;
    connectionEntityUpdate(entity: ControlEntityInstance, controlId: string): Promise<boolean>;
    connectionEntityDelete(entityModel: SomeEntityModel, _controlId: string): Promise<boolean>;
    connectionEntityLearnOptions(entityModel: SomeEntityModel, controlId: string): Promise<CompanionOptionValues | undefined | void>;
}
export {};
