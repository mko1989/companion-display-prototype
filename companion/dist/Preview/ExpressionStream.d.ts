import type { ExpressionStreamResult } from '@companion-app/shared/Expression/ExpressionResult.js';
import type { ControlsController } from '../Controls/Controller.js';
export declare class PreviewExpressionStream {
    #private;
    constructor(controlsController: ControlsController);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watchExpression: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                expression: string;
                controlId: string | null;
                isVariableString: boolean;
                requiredType?: string | undefined;
            };
            output: AsyncIterable<ExpressionStreamResult, void, any>;
            meta: object;
        }>;
    }>>;
    onVariablesChanged: (changed: Set<string>, fromControlId: string | null) => void;
}
