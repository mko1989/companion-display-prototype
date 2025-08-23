import type { ModuleManifest } from '@companion-module/base';
/**
 * Get the path to the Node.js binary for the given runtime type.
 */
export declare function getNodeJsPath(runtimeType: string): Promise<string | null>;
export declare function getNodeJsPermissionArguments(manifest: ModuleManifest, moduleApiVersion: string, moduleDir: string): string[];
