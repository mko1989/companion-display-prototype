import type { ControlsController } from '../Controls/Controller.js';
import type { GraphicsController } from '../Graphics/Controller.js';
import type { IPageStore } from '../Page/Store.js';
import type EventEmitter from 'node:events';
import type { ControlCommonEvents } from '../Controls/ControlDependencies.js';
export declare class PreviewController {
    #private;
    constructor(graphicsController: GraphicsController, pageStore: IPageStore, controlsController: ControlsController, controlEvents: EventEmitter<ControlCommonEvents>);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        graphics: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            location: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    location: unknown;
                };
                output: AsyncIterable<import("@companion-app/shared/Model/Common.js").WrappedImage, void, any>;
                meta: object;
            }>;
            controlId: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    controlId: string;
                };
                output: AsyncIterable<string | null, void, any>;
                meta: object;
            }>;
            preset: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    connectionId: string;
                    presetId: string;
                };
                output: AsyncIterable<string | null, void, any>;
                meta: object;
            }>;
            reference: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    controlId: string;
                    options: {
                        [x: string]: any;
                    };
                };
                output: AsyncIterable<string | null, void, any>;
                meta: object;
            }>;
        }>>;
        expressionStream: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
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
                output: AsyncIterable<import("@companion-app/shared/Expression/ExpressionResult.js").ExpressionStreamResult, void, any>;
                meta: object;
            }>;
        }>>;
    }>>;
    onControlIdsLocationChanged(controlIds: string[]): void;
    onVariablesChanged(allChangedSet: Set<string>, fromControlId: string | null): void;
}
