import { Logger } from '../Log/Controller.js';
import type express from 'express';
import type { SomeEncodedCompanionConfigField, EncodeIsVisible } from '@companion-module/base/dist/host-api/api.js';
import type { InstanceStatus } from './Status.js';
import type { ConnectionConfig } from '@companion-app/shared/Model/Connections.js';
import { SomeCompanionActionInputField, type CompanionOptionValues } from '@companion-module/base';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import type { InstanceDefinitions } from './Definitions.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { VariablesController } from '../Variables/Controller.js';
import type { ServiceOscSender } from '../Service/OscSender.js';
import type { InstanceSharedUdpManager } from './SharedUdpManager.js';
import { ActionEntityModel, SomeEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import type { RespawnMonitor } from '@companion-app/shared/Respawn.js';
import { InternalActionInputField, InternalFeedbackInputField } from '@companion-app/shared/Model/Options.js';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
export interface InstanceModuleWrapperDependencies {
    readonly controls: ControlsController;
    readonly variables: VariablesController;
    readonly oscSender: ServiceOscSender;
    readonly instanceDefinitions: InstanceDefinitions;
    readonly instanceStatus: InstanceStatus;
    readonly sharedUdpManager: InstanceSharedUdpManager;
    readonly setConnectionConfig: (connectionId: string, config: unknown | null, secrets: unknown | null, newUpgradeIndex: number | null) => void;
    readonly debugLogLine: (connectionId: string, level: string, message: string) => void;
}
export declare class SocketEventsHandler {
    #private;
    logger: Logger;
    readonly connectionId: string;
    hasRecordActionsHandler: boolean;
    constructor(deps: InstanceModuleWrapperDependencies, monitor: RespawnMonitor, connectionId: string, apiVersion0: string);
    /**
     * Initialise the instance class running in the child process
     */
    init(config: ConnectionConfig): Promise<void>;
    /**
     * Forward an updated config object to the instance class
     */
    updateConfigAndLabel(config: ConnectionConfig): Promise<void>;
    /**
     * Fetch the config fields from the instance to show in the ui
     */
    requestConfigFields(): Promise<SomeEncodedCompanionConfigField[]>;
    /**
     * Send all feedback instances to the child process
     * @access public - needs to be re-run when the topbar setting changes
     */
    sendAllFeedbackInstances(): Promise<void>;
    /**
     * Send the list of changed variables to the child process
     * @access public - called whenever variables change
     */
    sendVariablesChanged(changedVariableIdSet: Set<string>, changedVariableIds: string[]): Promise<void>;
    entityUpdate(entity: ControlEntityInstance, controlId: string): Promise<void>;
    /**
     *
     */
    entityLearnValues(entity: SomeEntityModel, controlId: string): Promise<CompanionOptionValues | undefined | void>;
    /**
     * Inform the child instance class about an entity that has been deleted
     */
    entityDelete(oldEntity: SomeEntityModel): Promise<void>;
    /**
     * Tell the child instance class to execute an action
     */
    actionRun(action: ActionEntityModel, extras: RunActionExtras): Promise<void>;
    /**
     * Tell the child instance class to 'destroy' itself
     */
    destroy(): Promise<void>;
    /**
     * Perform any cleanup
     */
    cleanup(): void;
    /**
     *
     */
    executeHttpRequest(req: express.Request, res: express.Response): void;
    /**
     * Inform the child instance class to start or stop recording actions
     */
    startStopRecordingActions(recording: boolean): Promise<void>;
}
export declare function translateOptionsIsVisibleAndUseVariables(options: EncodeIsVisible<SomeCompanionActionInputField>[], usesInternalVariableParsing: boolean): (InternalActionInputField | InternalFeedbackInputField)[];
export interface RunActionExtras {
    controlId: string;
    surfaceId: string | undefined;
    location: ControlLocation | undefined;
    abortDelayed: AbortSignal;
    executionMode: 'sequential' | 'concurrent';
}
export interface VariableDefinitionTmp {
    label: string;
    name: string;
}
