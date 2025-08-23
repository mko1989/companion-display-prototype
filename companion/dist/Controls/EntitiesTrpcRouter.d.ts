import type { SomeControl } from './IControlFragments.js';
import type { InstanceDefinitions } from '../Instance/Definitions.js';
import { EntityModelType } from '@companion-app/shared/Model/EntityModel.js';
import type { ActiveLearningStore } from '../Resources/ActiveLearningStore.js';
import type { CompanionVariableValues } from '@companion-module/base';
export declare function createEntitiesTrpcRouter(controlsMap: Map<string, SomeControl<any>>, instanceDefinitions: InstanceDefinitions, activeLearningStore: ActiveLearningStore): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
    ctx: import("../UI/TRPC.js").TrpcContext;
    meta: object;
    errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
    transformer: false;
}, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
    add: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            ownerId: unknown;
            connectionId: string;
            entityType: EntityModelType;
            entityDefinition: string;
        };
        output: string | null;
        meta: object;
    }>;
    learnOptions: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
        };
        output: boolean;
        meta: object;
    }>;
    setEnabled: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
            enabled: boolean;
        };
        output: boolean;
        meta: object;
    }>;
    setHeadline: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
            headline: string;
        };
        output: boolean;
        meta: object;
    }>;
    remove: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
        };
        output: boolean;
        meta: object;
    }>;
    duplicate: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
        };
        output: boolean;
        meta: object;
    }>;
    setOption: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
            key: string;
            value: any;
        };
        output: boolean;
        meta: object;
    }>;
    setConnection: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
            connectionId: string;
        };
        output: boolean;
        meta: object;
    }>;
    setInverted: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
            isInverted: boolean;
        };
        output: boolean;
        meta: object;
    }>;
    move: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            moveEntityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            moveEntityId: string;
            newOwnerId: unknown;
            newEntityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            newIndex: number;
        };
        output: boolean;
        meta: object;
    }>;
    setStyleSelection: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
            selected: string[];
        };
        output: boolean;
        meta: object;
    }>;
    setStyleValue: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
            key: string;
            value: any;
        };
        output: boolean;
        meta: object;
    }>;
    setVariableName: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
            name: string;
        };
        output: boolean;
        meta: object;
    }>;
    setVariableValue: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                stepId: string;
                setId: unknown;
            };
            entityId: string;
            value: any;
        };
        output: boolean;
        meta: object;
    }>;
    localVariableValues: import("@trpc/server").TRPCQueryProcedure<{
        input: {
            controlId: string;
        };
        output: CompanionVariableValues;
        meta: object;
    }>;
}>>;
