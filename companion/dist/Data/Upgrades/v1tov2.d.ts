import type { DataStoreBase } from '../StoreBase.js';
import type { Logger } from '../../Log/Controller.js';
/**
 * do the database upgrades to convert from the v1 to the v2 format
 */
declare function convertDatabase15To32(db: DataStoreBase<any>, _logger: Logger): void;
declare function convertImport15To32(obj: any): any;
declare const _default: {
    upgradeStartup: typeof convertDatabase15To32;
    upgradeImport: typeof convertImport15To32;
};
export default _default;
