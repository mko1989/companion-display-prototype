import { VariablesCustomVariable } from './CustomVariable.js';
import { VariablesInstanceDefinitions } from './InstanceDefinitions.js';
import { VariablesValues } from './Values.js';
import type { DataDatabase } from '../Data/Database.js';
export declare class VariablesController {
    readonly custom: VariablesCustomVariable;
    readonly values: VariablesValues;
    readonly definitions: VariablesInstanceDefinitions;
    constructor(db: DataDatabase);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        definitions: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/Variables.js").VariableDefinitionUpdate, void, any>;
                meta: object;
            }>;
        }>>;
        values: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            connection: import("@trpc/server").TRPCQueryProcedure<{
                input: {
                    label: string;
                };
                output: Record<string, import("@companion-module/base").CompanionVariableValue | undefined> | undefined;
                meta: object;
            }>;
            subset: import("@trpc/server").TRPCQueryProcedure<{
                input: {
                    items: {
                        label: string;
                        name: string;
                    }[];
                };
                output: Record<string, any>;
                meta: object;
            }>;
        }>>;
    }>>;
}
