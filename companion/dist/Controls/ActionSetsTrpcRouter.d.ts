import type { SomeControl } from './IControlFragments.js';
export declare function createActionSetsTrpcRouter(controlsMap: Map<string, SomeControl<any>>): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
    ctx: import("../UI/TRPC.js").TrpcContext;
    meta: object;
    errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
    transformer: false;
}, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
    add: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            stepId: string;
        };
        output: boolean;
        meta: object;
    }>;
    remove: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            stepId: string;
            setId: number;
        };
        output: boolean;
        meta: object;
    }>;
    rename: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            stepId: string;
            oldSetId: number;
            newSetId: number;
        };
        output: boolean;
        meta: object;
    }>;
    setRunWhileHeld: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            stepId: string;
            setId: number;
            runWhileHeld: boolean;
        };
        output: boolean;
        meta: object;
    }>;
}>>;
