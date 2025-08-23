import type { TriggerCollections } from './TriggerCollections.js';
import type { SomeControl } from './IControlFragments.js';
import type { TriggerEvents } from './TriggerEvents.js';
import type { ControlChangeEvents, ControlDependencies } from './ControlDependencies.js';
import type { DataStoreTableView } from '../Data/StoreBase.js';
import type EventEmitter from 'events';
import type { TriggersUpdate } from '@companion-app/shared/Model/TriggerModel.js';
import type { SomeControlModel } from '@companion-app/shared/Model/Controls.js';
export declare function createTriggersTrpcRouter(changeEvents: EventEmitter<ControlChangeEvents>, triggerCollections: TriggerCollections, dbTable: DataStoreTableView<Record<string, SomeControlModel>>, controlsMap: Map<string, SomeControl<any>>, triggerEvents: TriggerEvents, deps: ControlDependencies): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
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
            output: AsyncIterable<import("@companion-app/shared/Model/Collections.js").CollectionBase<import("@companion-app/shared/Model/TriggerModel.js").TriggerCollectionData>[], void, any>;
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
        output: AsyncIterable<TriggersUpdate, any, any>;
        meta: object;
    }>;
    create: import("@trpc/server").TRPCMutationProcedure<{
        input: void;
        output: string;
        meta: object;
    }>;
    delete: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
        };
        output: boolean;
        meta: object;
    }>;
    clone: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
        };
        output: string | false;
        meta: object;
    }>;
    testActions: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
        };
        output: boolean;
        meta: object;
    }>;
    reorder: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            collectionId: string | null;
            controlId: string;
            dropIndex: number;
        };
        output: boolean;
        meta: object;
    }>;
}>>;
