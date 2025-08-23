import type { DataStoreTableView } from '../Data/StoreBase.js';
import type { CollectionBase } from '@companion-app/shared/Model/Collections.js';
export declare abstract class CollectionsBaseController<TCollectionMetadata> {
    #private;
    protected data: CollectionBase<TCollectionMetadata>[];
    constructor(dbTable: DataStoreTableView<Record<string, CollectionBase<TCollectionMetadata>>>);
    /**
     * Discard all collections and put all items back to be loose at the root
     */
    discardAllCollections(): void;
    /**
     * Replace all collections with imported collections
     */
    replaceCollections(collections: CollectionBase<TCollectionMetadata>[]): void;
    /**
     * Some of the collections have been modified in some way, emit an update to interested parties (eg the UI)
     */
    protected emitUpdate(rows: CollectionBase<TCollectionMetadata>[]): void;
    protected abstract emitUpdateUser(rows: CollectionBase<TCollectionMetadata>[]): void;
    /**
     * Ensure that all collectionIds in the data are valid collections
     */
    abstract removeUnknownCollectionReferences(): void;
    /**
     * Get a set of all the known collection ids
     */
    collectAllCollectionIds(): Set<string>;
    /**
     * Check if a collection id exists in the hierarchy
     * @param collectionId The collection id to check
     * @returns true if the collection id exists, false otherwise
     */
    doesCollectionIdExist(collectionId: string | null | undefined): boolean;
    /**
     * Get a reference to the collections data
     */
    get collectionData(): CollectionBase<TCollectionMetadata>[];
    protected collectionCreate: (label: string, metaData: TCollectionMetadata) => string;
    protected collectionRemove: (collectionId: string) => void;
    protected collectionSetName: (collectionId: string, collectionName: string) => void;
    protected collectionModifyMetaData: (collectionId: string, modifier: (collection: CollectionBase<TCollectionMetadata>) => void) => void;
    protected collectionMove: (collectionId: string, parentId: string | null, dropIndex: number) => void;
    protected findCollectionAndParent(collectionId: string): {
        rootCollection: CollectionBase<TCollectionMetadata>;
        parentCollection: CollectionBase<TCollectionMetadata> | null;
        collection: CollectionBase<TCollectionMetadata>;
    } | null;
    protected createTrpcRouterBase(): {
        watchQuery: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<CollectionBase<TCollectionMetadata>[], void, any>;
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
    };
}
