import type { VariableDefinitionTmp } from '../Instance/Wrapper.js';
import type { IPageStore } from '../Page/Store.js';
import type { ActionForVisitor, FeedbackForVisitor, InternalModuleFragment, InternalModuleFragmentEvents, InternalVisitor } from './Types.js';
import { EventEmitter } from 'events';
import type { InternalModuleUtils } from './Util.js';
export declare class InternalPage extends EventEmitter<InternalModuleFragmentEvents> implements InternalModuleFragment {
    #private;
    constructor(_internalUtils: InternalModuleUtils, pageStore: IPageStore);
    getVariableDefinitions(): VariableDefinitionTmp[];
    updateVariables(): void;
    visitReferences(_visitor: InternalVisitor, _actions: ActionForVisitor[], _feedbacks: FeedbackForVisitor[]): void;
}
