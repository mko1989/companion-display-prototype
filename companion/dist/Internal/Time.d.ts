import type { ActionForVisitor, FeedbackForVisitor, InternalModuleFragment, InternalModuleFragmentEvents, InternalVisitor } from './Types.js';
import type { VariableDefinitionTmp } from '../Instance/Wrapper.js';
import { EventEmitter } from 'events';
import type { InternalModuleUtils } from './Util.js';
export declare class InternalTime extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(_internalUtils: InternalModuleUtils);
    getVariableDefinitions(): VariableDefinitionTmp[];
    updateVariables(): void;
    visitReferences(_visitor: InternalVisitor, _actions: ActionForVisitor[], _feedbacks: FeedbackForVisitor[]): void;
}
