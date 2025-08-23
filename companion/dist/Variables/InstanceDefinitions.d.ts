import type { VariableDefinitionUpdate } from '@companion-app/shared/Model/Variables.js';
import type { VariableDefinitionTmp } from '../Instance/Wrapper.js';
/**
 * Variable definitions as defined by the instances/connections
 */
export declare class VariablesInstanceDefinitions {
    #private;
    constructor();
    forgetConnection(_id: string, label: string): void;
    connectionLabelRename(labelFrom: string, labelTo: string): void;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<VariableDefinitionUpdate, void, any>;
            meta: object;
        }>;
    }>>;
    /**
     * Set the variable definitions for a connection
     */
    setVariableDefinitions(connectionLabel: string, variables: VariableDefinitionTmp[]): void;
    getVariableLabel(connectionLabel: string, variableId: string): string | undefined;
}
