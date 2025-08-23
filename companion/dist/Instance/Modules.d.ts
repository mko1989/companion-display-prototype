import type express from 'express';
import { type ModuleManifest } from '@companion-module/base';
import type { ClientModuleInfo, ModuleInfoUpdate, ModuleUpgradeToOtherVersion } from '@companion-app/shared/Model/ModuleInfo.js';
import type { InstanceController } from './Controller.js';
import type { ModuleVersionInfo } from './Types.js';
import { ModuleStoreService } from './ModuleStore.js';
export declare class InstanceModules {
    #private;
    constructor(instance: InstanceController, apiRouter: express.Router, installedModulesDir: string);
    /**
     * Parse and init a new module which has just been installed on disk
     * @param moduleDir Freshly installed module directory
     * @param manifest The module's manifest
     */
    loadInstalledModule(moduleDir: string, manifest: ModuleManifest): Promise<void>;
    /**
     * Cleanup any uses of a module, so that it can be removed from disk
     * @param moduleId The module's id
     * @param mode Whether the module is a custom or release module
     * @param versionId The version of the module
     */
    uninstallModule(moduleId: string, versionId: string): Promise<void>;
    /**
     * Initialise instances
     * @param extraModulePath - extra directory to search for modules
     */
    initInstances(extraModulePath: string): Promise<void>;
    /**
     * Reload modules from developer path
     */
    reloadExtraModule(fullpath: string): Promise<void>;
    getLatestVersionOfModule(instance_type: string, allowDev: boolean): string | null;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<ModuleInfoUpdate, void, any>;
            meta: object;
        }>;
        watchUpgradeToOther: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                moduleId: string;
            };
            output: AsyncIterable<ModuleUpgradeToOtherVersion[], void, any>;
            meta: object;
        }>;
    }>>;
    listenToStoreEvents(modulesStore: ModuleStoreService): void;
    /**
     * Get display version of module infos
     */
    getModulesJson(): Record<string, ClientModuleInfo>;
    /**
     * Get the manifest for a module
     */
    getModuleManifest(moduleId: string, versionId: string | null): ModuleVersionInfo | undefined;
    /**
     * Check whether a module is known and has a version installed
     */
    hasModule(moduleId: string): boolean;
}
