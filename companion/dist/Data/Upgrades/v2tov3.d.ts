import type { DataStoreBase } from '../StoreBase.js';
import type { Logger } from '../../Log/Controller.js';
/**
 * do the database upgrades to convert from the v2 to the v3 format
 */
declare function convertDatabaseToV3(db: DataStoreBase<any>, logger: Logger): void;
declare function convertImportToSets(obj: any, logger: Logger): any;
declare const _default: {
    upgradeStartup: typeof convertDatabaseToV3;
    upgradeImport: typeof convertImportToSets;
};
export default _default;
