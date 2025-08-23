import type { ActionRecorder } from '../Controls/ActionRecorder.js';
import type { IPageStore } from '../Page/Store.js';
import type { ActionForVisitor, FeedbackForVisitor, FeedbackEntityModelExt, InternalModuleFragment, InternalVisitor, InternalActionDefinition, InternalFeedbackDefinition, InternalModuleFragmentEvents } from './Types.js';
import type { RunActionExtras, VariableDefinitionTmp } from '../Instance/Wrapper.js';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import type { InternalModuleUtils } from './Util.js';
import { EventEmitter } from 'events';
export declare class InternalActionRecorder extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(internalUtils: InternalModuleUtils, actionRecorder: ActionRecorder, pageStore: IPageStore);
    getActionDefinitions(): Record<string, InternalActionDefinition>;
    executeAction(action: ControlEntityInstance, extras: RunActionExtras): boolean;
    getFeedbackDefinitions(): Record<string, InternalFeedbackDefinition>;
    /**
     * Get an updated value for a feedback
     */
    executeFeedback(feedback: FeedbackEntityModelExt): boolean | void;
    visitReferences(visitor: InternalVisitor, actions: ActionForVisitor[], feedbacks: FeedbackForVisitor[]): void;
    getVariableDefinitions(): VariableDefinitionTmp[];
}
