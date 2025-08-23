import type { ClientModuleInfo } from '@companion-app/shared/Model/ModuleInfo.js';
import type { ModuleVersionInfo } from './Types.js';
/**
 * Information about a module
 */
export declare class InstanceModuleInfo {
    id: string;
    devModule: ModuleVersionInfo | null;
    installedVersions: Record<string, ModuleVersionInfo | undefined>;
    constructor(id: string);
    getVersion(versionId: string | null): ModuleVersionInfo | null;
    getLatestVersion(isBeta: boolean): ModuleVersionInfo | null;
    toClientJson(): ClientModuleInfo | null;
}
