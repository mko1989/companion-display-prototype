import type { FeedbackForVisitor, FeedbackEntityModelExt, InternalModuleFragment, InternalVisitor, ExecuteFeedbackResultWithReferences, ActionForVisitor, InternalActionDefinition, InternalFeedbackDefinition, InternalModuleFragmentEvents } from './Types.js';
import type { GraphicsController } from '../Graphics/Controller.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { IPageStore } from '../Page/Store.js';
import type { RunActionExtras } from '../Instance/Wrapper.js';
import { type ActionEntityModel, type FeedbackEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import { type InternalModuleUtils } from './Util.js';
import { EventEmitter } from 'events';
export declare class InternalControls extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(internalUtils: InternalModuleUtils, graphicsController: GraphicsController, controlsController: ControlsController, pageStore: IPageStore);
    getActionDefinitions(): Record<string, InternalActionDefinition>;
    getFeedbackDefinitions(): Record<string, InternalFeedbackDefinition>;
    feedbackUpgrade(feedback: FeedbackEntityModel, _controlId: string): FeedbackEntityModel | void;
    executeFeedback(feedback: FeedbackEntityModelExt): ExecuteFeedbackResultWithReferences | void;
    forgetFeedback(feedback: FeedbackEntityModel): void;
    actionUpgrade(action: ActionEntityModel, _controlId: string): ActionEntityModel | void;
    executeAction(action: ControlEntityInstance, extras: RunActionExtras): boolean;
    visitReferences(_visitor: InternalVisitor, _actions: ActionForVisitor[], _feedbacks: FeedbackForVisitor[]): void;
}
