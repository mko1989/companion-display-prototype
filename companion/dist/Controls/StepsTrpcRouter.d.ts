import type { SomeControl } from './IControlFragments.js';
export declare function createStepsTrpcRouter(controlsMap: Map<string, SomeControl<any>>): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
    ctx: import("../UI/TRPC.js").TrpcContext;
    meta: object;
    errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
    transformer: false;
}, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
    add: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
        };
        output: string | false;
        meta: object;
    }>;
    duplicate: import("@trpc/server").TRPCMutationProcedure<{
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
        };
        output: boolean;
        meta: object;
    }>;
    swap: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            stepId1: string;
            stepId2: string;
        };
        output: boolean;
        meta: object;
    }>;
    setCurrent: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            stepId: string;
        };
        output: boolean;
        meta: object;
    }>;
    rename: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            stepId: string;
            newName: string;
        };
        output: boolean;
        meta: object;
    }>;
}>>;
