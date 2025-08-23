import type { DataStoreBase } from '../StoreBase.js';
import type { Logger } from '../../Log/Controller.js';
/**
 * do the database upgrades to convert from the v3 to the v4 format
 */
declare function convertDatabaseToV4(db: DataStoreBase<any>, _logger: Logger): void;
declare function convertImportToV4(obj: any): any;
declare const _default: {
    upgradeStartup: typeof convertDatabaseToV4;
    upgradeImport: typeof convertImportToV4;
};
export default _default;
