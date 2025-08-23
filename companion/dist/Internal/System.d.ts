import type { RunActionExtras, VariableDefinitionTmp } from '../Instance/Wrapper.js';
import type { ActionForVisitor, FeedbackForVisitor, InternalActionDefinition, InternalModuleFragment, InternalModuleFragmentEvents, InternalVisitor } from './Types.js';
import type { VariablesController } from '../Variables/Controller.js';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import type { InternalModuleUtils } from './Util.js';
import { EventEmitter } from 'events';
import type { DataUserConfig } from '../Data/UserConfig.js';
export declare class InternalSystem extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(internalUtils: InternalModuleUtils, userConfigController: DataUserConfig, variableController: VariablesController, requestExit: (fromInternal: boolean, restart: boolean) => void);
    /**
     * Update the bind IP address variable
     * @param bindIp The IP address being bound to
     */
    updateBindIp(bindIp: string): void;
    getVariableDefinitions(): VariableDefinitionTmp[];
    getActionDefinitions(): Record<string, InternalActionDefinition>;
    executeAction(action: ControlEntityInstance, extras: RunActionExtras): Promise<boolean>;
    visitReferences(_visitor: InternalVisitor, _actions: ActionForVisitor[], _feedbacks: FeedbackForVisitor[]): void;
}
