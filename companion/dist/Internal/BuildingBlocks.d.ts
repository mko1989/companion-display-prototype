import type { FeedbackForVisitor, InternalModuleFragment, InternalVisitor, InternalFeedbackDefinition, InternalActionDefinition, ActionForVisitor, InternalModuleFragmentEvents } from './Types.js';
import type { ActionRunner } from '../Controls/ActionRunner.js';
import type { RunActionExtras } from '../Instance/Wrapper.js';
import { FeedbackEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import type { InternalModuleUtils } from './Util.js';
import { EventEmitter } from 'events';
export declare class InternalBuildingBlocks extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(internalUtils: InternalModuleUtils);
    getFeedbackDefinitions(): Record<string, InternalFeedbackDefinition>;
    getActionDefinitions(): Record<string, InternalActionDefinition>;
    feedbackUpgrade(feedback: FeedbackEntityModel, _controlId: string): FeedbackEntityModel | void;
    /**
     * Execute a logic feedback
     */
    executeLogicFeedback(feedback: FeedbackEntityModel, childValues: boolean[]): boolean;
    executeAction(action: ControlEntityInstance, extras: RunActionExtras, actionRunner: ActionRunner): Promise<boolean> | boolean;
    visitReferences(_visitor: InternalVisitor, _actions: ActionForVisitor[], _feedbacks: FeedbackForVisitor[]): void;
}
