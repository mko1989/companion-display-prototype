import type { FeedbackForVisitor, InternalModuleFragment, InternalVisitor, InternalActionDefinition, ActionForVisitor, InternalModuleFragmentEvents } from './Types.js';
import type { VariablesController } from '../Variables/Controller.js';
import type { RunActionExtras } from '../Instance/Wrapper.js';
import type { ActionEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import type { InternalModuleUtils } from './Util.js';
import { EventEmitter } from 'events';
export declare class InternalCustomVariables extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(internalUtils: InternalModuleUtils, variableController: VariablesController);
    getActionDefinitions(): Record<string, InternalActionDefinition>;
    actionUpgrade(action: ActionEntityModel, _controlId: string): ActionEntityModel | void;
    executeAction(action: ControlEntityInstance, extras: RunActionExtras): boolean;
    visitReferences(visitor: InternalVisitor, actions: ActionForVisitor[], _feedbacks: FeedbackForVisitor[]): void;
}
