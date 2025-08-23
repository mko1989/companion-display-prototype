import EventEmitter from 'events';
import { VariablesCache } from './Util.js';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import type { CompanionVariableValue, CompanionVariableValues } from '@companion-module/base';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import { VariablesAndExpressionParser } from './VariablesAndExpressionParser.js';
export interface VariablesValuesEvents {
    variables_changed: [changed: Set<string>, connection_labels: Set<string>];
    local_variables_changed: [changed: Set<string>, fromControlId: string];
}
export declare class VariablesValues extends EventEmitter<VariablesValuesEvents> {
    #private;
    getVariableValue(label: string, name: string): CompanionVariableValue | undefined;
    getCustomVariableValue(name: string): CompanionVariableValue | undefined;
    getVariableDefinitions(label: string): string[] | undefined;
    createVariablesAndExpressionParser(controlLocation: ControlLocation | null | undefined, localValues: ControlEntityInstance[] | null, overrideVariableValues: CompanionVariableValues | null): VariablesAndExpressionParser;
    forgetConnection(_id: string, label: string): void;
    connectionLabelRename(labelFrom: string, labelTo: string): void;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        connection: import("@trpc/server").TRPCQueryProcedure<{
            input: {
                label: string;
            };
            output: Record<string, CompanionVariableValue | undefined> | undefined;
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
    setVariableValues(label: string, variables: VariableValueEntry[]): void;
    /**
     * Variables to inject based on location
     */
    addInjectedVariablesForLocation(values: VariablesCache, location: ControlLocation | null | undefined): void;
}
export interface VariableValueEntry {
    id: string;
    value: CompanionVariableValue | undefined;
}
