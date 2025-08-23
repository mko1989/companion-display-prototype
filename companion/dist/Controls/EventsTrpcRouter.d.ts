import type { SomeControl } from './IControlFragments.js';
import type { InstanceDefinitions } from '../Instance/Definitions.js';
export declare function createEventsTrpcRouter(controlsMap: Map<string, SomeControl<any>>, instanceDefinitions: InstanceDefinitions): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
    ctx: import("../UI/TRPC.js").TrpcContext;
    meta: object;
    errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
    transformer: false;
}, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
    add: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            eventType: string;
        };
        output: boolean;
        meta: object;
    }>;
    setEnabled: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            eventId: string;
            enabled: boolean;
        };
        output: boolean;
        meta: object;
    }>;
    setHeadline: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            eventId: string;
            headline: string;
        };
        output: boolean;
        meta: object;
    }>;
    remove: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            eventId: string;
        };
        output: boolean;
        meta: object;
    }>;
    duplicate: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            eventId: string;
        };
        output: boolean;
        meta: object;
    }>;
    setOption: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            eventId: string;
            key: string;
            value: any;
        };
        output: boolean;
        meta: object;
    }>;
    reorder: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            oldIndex: number;
            newIndex: number;
        };
        output: boolean;
        meta: object;
    }>;
}>>;
