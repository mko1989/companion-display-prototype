import type { ModuleVersionInfo } from './Types.js';
export declare class InstanceModuleScanner {
    #private;
    /**
     * Load information about all modules in a directory
     * @access private
     * @param searchDir - Path to search for modules
     * @param checkForPackaged - Whether to check for a packaged version
     */
    loadInfoForModulesInDir(searchDir: string, checkForPackaged: boolean): Promise<ModuleVersionInfo[]>;
    /**
     * Load information about a module
     * @param fullpath - Fullpath to the module
     * @param checkForPackaged - Whether to check for a packaged version
     */
    loadInfoForModule(fullpath: string, checkForPackaged: boolean): Promise<ModuleVersionInfo | undefined>;
}
export declare function getHelpPathForInstalledModule(moduleId: string, versionId: string): string;
