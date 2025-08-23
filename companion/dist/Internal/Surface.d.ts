import type { ActionForVisitor, FeedbackForVisitor, FeedbackEntityModelExt, InternalModuleFragment, InternalVisitor, InternalActionDefinition, InternalFeedbackDefinition, InternalModuleFragmentEvents } from './Types.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { IPageStore } from '../Page/Store.js';
import type { SurfaceController } from '../Surface/Controller.js';
import type { RunActionExtras, VariableDefinitionTmp } from '../Instance/Wrapper.js';
import { type ActionEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import type { InternalModuleUtils } from './Util.js';
import { EventEmitter } from 'events';
export declare class InternalSurface extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(internalUtils: InternalModuleUtils, surfaceController: SurfaceController, controlsController: ControlsController, pageStore: IPageStore);
    getVariableDefinitions(): VariableDefinitionTmp[];
    updateVariables(): void;
    actionUpgrade(action: ActionEntityModel, _controlId: string): void | ActionEntityModel;
    getActionDefinitions(): Record<string, InternalActionDefinition>;
    executeAction(action: ControlEntityInstance, extras: RunActionExtras): boolean;
    getFeedbackDefinitions(): Record<string, InternalFeedbackDefinition>;
    executeFeedback(feedback: FeedbackEntityModelExt): boolean | void;
    visitReferences(_visitor: InternalVisitor, _actions: ActionForVisitor[], _feedbacks: FeedbackForVisitor[]): void;
}
