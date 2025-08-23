import type { ModuleStoreListCacheEntry, ModuleStoreListCacheStore, ModuleStoreModuleInfoStore, ModuleStoreModuleInfoVersion } from '@companion-app/shared/Model/ModulesStore.js';
import type { DataCache } from '../Data/Cache.js';
import EventEmitter from 'node:events';
import type { AppInfo } from '../Registry.js';
export type ModuleStoreServiceEvents = {
    storeListUpdated: [data: ModuleStoreListCacheStore];
    refreshProgress: [moduleId: string | null, percent: number];
    [id: `update:${string}`]: [data: ModuleStoreModuleInfoStore | null];
};
export declare class ModuleStoreService extends EventEmitter<ModuleStoreServiceEvents> {
    #private;
    constructor(appInfo: AppInfo, cacheStore: DataCache);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watchList: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<ModuleStoreListCacheStore, void, any>;
            meta: object;
        }>;
        watchRefreshProgress: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<{
                moduleId: string | null;
                percent: number;
            }, void, any>;
            meta: object;
        }>;
        watchModuleInfo: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                moduleId: string;
            };
            output: AsyncIterable<ModuleStoreModuleInfoStore | null, void, any>;
            meta: object;
        }>;
        refreshList: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        refreshModuleInfo: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                moduleId: string;
            };
            output: void;
            meta: object;
        }>;
    }>>;
    getCachedStoreList(): Record<string, ModuleStoreListCacheEntry>;
    getCachedModuleVersionInfo(moduleId: string, versionId: string): ModuleStoreModuleInfoVersion | null;
    fetchModuleVersionInfo(moduleId: string, versionId: string | null, onlyCompatible: boolean): Promise<ModuleStoreModuleInfoVersion | null>;
    refreshStoreListData(): void;
}
