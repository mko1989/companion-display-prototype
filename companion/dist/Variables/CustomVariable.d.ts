import type { VariablesValues } from './Values.js';
import type { CustomVariableCollection, CustomVariableDefinition, CustomVariablesModel, CustomVariableUpdate } from '@companion-app/shared/Model/CustomVariableModel.js';
import type { DataDatabase } from '../Data/Database.js';
import type { CompanionVariableValue } from '@companion-module/base';
import EventEmitter from 'events';
export interface VariablesCustomVariableEvents {
    custom_variable_definition_changed: [id: string, info: CustomVariableDefinition | null];
}
export declare class VariablesCustomVariable extends EventEmitter<VariablesCustomVariableEvents> {
    #private;
    constructor(db: DataDatabase, variableValues: VariablesValues);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        collections: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionName: string;
                };
                output: string;
                meta: object;
            }>;
            watchQuery: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/Collections.js").CollectionBase<null>[], void, any>;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionId: string;
                };
                output: void;
                meta: object;
            }>;
            setName: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionId: string;
                    collectionName: string;
                };
                output: void;
                meta: object;
            }>;
            reorder: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionId: string;
                    parentId: string | null;
                    dropIndex: number;
                };
                output: void;
                meta: object;
            }>;
        }>>;
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<CustomVariableUpdate[], void, any>;
            meta: object;
        }>;
        create: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
                defaultVal: string;
            };
            output: string | null;
            meta: object;
        }>;
        delete: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
            };
            output: void;
            meta: object;
        }>;
        setDefault: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
                value: any;
            };
            output: string | null;
            meta: object;
        }>;
        setCurrent: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
                value: any;
            };
            output: string | null;
            meta: object;
        }>;
        setDescription: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
                description: string;
            };
            output: string | null;
            meta: object;
        }>;
        setPersistence: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
                value: boolean;
            };
            output: string | null;
            meta: object;
        }>;
        reorder: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                collectionId: string | null;
                name: string;
                dropIndex: number;
            };
            output: void;
            meta: object;
        }>;
    }>>;
    exportCollections(): CustomVariableCollection[];
    replaceCollections(collections: CustomVariableCollection[]): void;
    /**
     * Create a new custom variable
     * @param name
     * @param defaultVal Default value of the variable (string)
     * @returns null or failure reason
     */
    createVariable(name: string, defaultVal: string): string | null;
    /**
     * Create a custom variable
     * @param name
     */
    deleteVariable(name: string): void;
    /**
     * Get all the current custom variable definitions
     */
    getDefinitions(): CustomVariablesModel;
    /**
     * Check if a custom variable exists
     */
    hasCustomVariable(name: string): boolean;
    /**
     * Initialise the custom variables
     */
    init(): void;
    /**
     * Replace all of the current custom variables with new ones
     */
    replaceDefinitions(custom_variables: CustomVariablesModel): void;
    /**
     * Remove any custom variables
     */
    reset(): void;
    /**
     * Set the persistence of a custom variable
     * @param name
     * @param persistent
     * @returns Failure reason, if any
     */
    setPersistence(name: string, persistent: boolean): string | null;
    /**
     * Set the order of the custom variable
     * @param newNames Sorted variable names
     */
    setOrder(collectionId: string | null, name: string, dropIndex: number): void;
    /**
     * Get the value of a custom variable
     */
    getValue(name: string): CompanionVariableValue | undefined;
    /**
     * Set the value of a custom variable
     * @param name
     * @param value
     * @returns Failure reason, if any
     */
    setValue(name: string, value: CompanionVariableValue | undefined): string | null;
    /**
     * Set the description of a custom variable
     * @param name
     * @param description
     * @returns Failure reason, if any
     */
    setVariableDescription(name: string, description: string): string | null;
    /**
     * Get the description of a custom variable
     * @param name
     * @returns Description or Unknown Name
     */
    getVariableDescription(name: string): string;
    /**
     * Reset a custom variable to the default value
     */
    resetValueToDefault(name: string): void;
    /**
     * Propagate the current value of a custom variable to be the new default value
     */
    syncValueToDefault(name: string): void;
    /**
     * Set the default value of a custom variable
     */
    setVariableDefaultValue(name: string, value: string): string | null;
}
