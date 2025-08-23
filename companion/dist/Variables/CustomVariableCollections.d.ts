import type { CustomVariableCollection } from '@companion-app/shared/Model/CustomVariableModel.js';
import type { DataDatabase } from '../Data/Database.js';
import { CollectionsBaseController } from '../Resources/CollectionsBase.js';
export declare class CustomVariableCollections extends CollectionsBaseController<null> {
    #private;
    constructor(db: DataDatabase, cleanUnknownCollectionIds: (validCollectionIds: ReadonlySet<string>) => void);
    /**
     * Ensure that all collectionIds in connections are valid collections
     */
    removeUnknownCollectionReferences(): void;
    emitUpdateUser(_rows: CustomVariableCollection[]): void;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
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
}
