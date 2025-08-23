import type { DataDatabase } from '../Data/Database.js';
import { CollectionsBaseController } from '../Resources/CollectionsBase.js';
import type { TriggerCollection, TriggerCollectionData } from '@companion-app/shared/Model/TriggerModel.js';
import type { TriggerEvents } from './TriggerEvents.js';
export declare class TriggerCollections extends CollectionsBaseController<TriggerCollectionData> {
    #private;
    constructor(db: DataDatabase, events: TriggerEvents, cleanUnknownCollectionIds: (validCollectionIds: Set<string>) => void, recheckTriggersEnabled: (enabledCollectionIds: ReadonlySet<string>) => void);
    isCollectionEnabled(collectionId: string | null | undefined, onlyDirect?: boolean): boolean;
    setCollectionEnabled(collectionId: string, enabled: boolean | 'toggle'): void;
    /**
     * Ensure that all collectionIds in triggers are valid collections
     */
    removeUnknownCollectionReferences(): void;
    emitUpdateUser(_rows: TriggerCollection[]): void;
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
        setEnabled: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                collectionId: string;
                enabled: boolean;
            };
            output: void;
            meta: object;
        }>;
        watchQuery: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<import("@companion-app/shared/Model/Collections.js").CollectionBase<TriggerCollectionData>[], void, any>;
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
