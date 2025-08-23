import type { ActionForVisitor, FeedbackForVisitor, FeedbackEntityModelExt, InternalModuleFragment, InternalVisitor, InternalFeedbackDefinition, InternalActionDefinition, ExecuteFeedbackResultWithReferences, InternalModuleFragmentEvents } from './Types.js';
import { type FeedbackEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import type { RunActionExtras } from '../Instance/Wrapper.js';
import type { IPageStore } from '../Page/Store.js';
import { type ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import type { InternalModuleUtils } from './Util.js';
import { EventEmitter } from 'events';
import type { ControlsController } from '../Controls/Controller.js';
export declare class InternalVariables extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(internalUtils: InternalModuleUtils, controlsController: ControlsController, pageStore: IPageStore);
    getFeedbackDefinitions(): Record<string, InternalFeedbackDefinition>;
    getActionDefinitions(): Record<string, InternalActionDefinition>;
    /**
     * Get an updated value for a feedback
     */
    executeFeedback(feedback: FeedbackEntityModelExt): boolean | ExecuteFeedbackResultWithReferences | void;
    forgetFeedback(feedback: FeedbackEntityModel): void;
    executeAction(action: ControlEntityInstance, extras: RunActionExtras): boolean;
    /**
     * Some variables have been changed
     */
    onVariablesChanged(changedVariablesSet: Set<string>, fromControlId: string | null): void;
    /**
     *
     */
    visitReferences(visitor: InternalVisitor, _actions: ActionForVisitor[], feedbacks: FeedbackForVisitor[]): void;
}
