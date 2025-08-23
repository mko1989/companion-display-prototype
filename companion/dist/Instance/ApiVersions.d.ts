import { SemVer } from 'semver';
export declare function doesModuleExpectLabelUpdates(apiVersion: SemVer | string): boolean;
export declare function doesModuleSupportPermissionsModel(apiVersion: SemVer | string): boolean;
export declare function doesModuleUseSeparateUpgradeMethod(apiVersion: SemVer | string): boolean;
