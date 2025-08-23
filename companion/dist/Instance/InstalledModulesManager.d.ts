import type { InstanceModules } from './Modules.js';
import type { ModuleStoreService } from './ModuleStore.js';
import type { AppInfo } from '../Registry.js';
import { ConnectionConfigStore } from './ConnectionConfigStore.js';
/**
 * This class manages the installed modules for an instance
 * It handles installing and uninstalling modules
 */
export declare class InstanceInstalledModulesManager {
    #private;
    constructor(appInfo: AppInfo, modulesManager: InstanceModules, modulesStore: ModuleStoreService, configStore: ConnectionConfigStore, installedModulesDir: string);
    /**
     * Initialise the user modules manager
     */
    init(): Promise<void>;
    ensureModuleIsInstalled(moduleId: string, versionId: string | null): void;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        bundleUpload: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watchProgress: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    sessionId: string;
                };
                output: AsyncIterable<number | null, void, any>;
                meta: object;
            }>;
            start: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    name: string;
                    size: number;
                };
                output: string;
                meta: object;
            }>;
            cancel: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                };
                output: void;
                meta: object;
            }>;
            uploadChunk: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                    offset: number;
                    data: string;
                };
                output: number;
                meta: object;
            }>;
            complete: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                    expectedChecksum: string;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
        installAllMissing: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        installModuleTar: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                tarBuffer: string;
            };
            output: string | null;
            meta: object;
        }>;
        installStoreModule: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                moduleId: string;
                versionId: string;
            };
            output: string | null;
            meta: object;
        }>;
        uninstallModule: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                moduleId: string;
                versionId: string;
            };
            output: string | null;
            meta: object;
        }>;
    }>>;
}
