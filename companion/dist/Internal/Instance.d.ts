import type { InstanceController } from '../Instance/Controller.js';
import type { RunActionExtras, VariableDefinitionTmp } from '../Instance/Wrapper.js';
import type { ActionForVisitor, FeedbackForVisitor, FeedbackEntityModelExt, InternalModuleFragment, InternalVisitor, InternalActionDefinition, InternalFeedbackDefinition, InternalModuleFragmentEvents } from './Types.js';
import type { CompanionFeedbackButtonStyleResult } from '@companion-module/base';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import { EventEmitter } from 'events';
import type { InternalModuleUtils } from './Util.js';
export declare class InternalInstance extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(_internalUrils: InternalModuleUtils, instanceController: InstanceController);
    getVariableDefinitions(): VariableDefinitionTmp[];
    getActionDefinitions(): Record<string, InternalActionDefinition>;
    getFeedbackDefinitions(): Record<string, InternalFeedbackDefinition>;
    executeAction(action: ControlEntityInstance, _extras: RunActionExtras): boolean;
    executeFeedback(feedback: FeedbackEntityModelExt): CompanionFeedbackButtonStyleResult | boolean | void;
    updateVariables(): void;
    visitReferences(visitor: InternalVisitor, actions: ActionForVisitor[], feedbacks: FeedbackForVisitor[]): void;
}
