import type { ActionForVisitor, FeedbackForVisitor, FeedbackEntityModelExt, InternalModuleFragment, InternalVisitor, InternalActionDefinition, InternalFeedbackDefinition, InternalModuleFragmentEvents } from './Types.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { RunActionExtras } from '../Instance/Wrapper.js';
import { type ActionEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import { EventEmitter } from 'events';
import type { InternalModuleUtils } from './Util.js';
export declare class InternalTriggers extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(_internalUtils: InternalModuleUtils, controlsController: ControlsController);
    getActionDefinitions(): Record<string, InternalActionDefinition>;
    actionUpgrade(action: ActionEntityModel, _controlId: string): ActionEntityModel | void;
    executeAction(action: ControlEntityInstance, _extras: RunActionExtras): boolean;
    getFeedbackDefinitions(): Record<string, InternalFeedbackDefinition>;
    executeFeedback(feedback: FeedbackEntityModelExt): boolean | void;
    visitReferences(_visitor: InternalVisitor, _actions: ActionForVisitor[], _feedbacks: FeedbackForVisitor[]): void;
}
