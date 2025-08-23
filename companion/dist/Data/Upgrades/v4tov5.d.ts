import type { DataStoreBase } from '../StoreBase.js';
import type { Logger } from '../../Log/Controller.js';
import type { SomeExportv4 } from '@companion-app/shared/Model/ExportModelv4.js';
/**
 * do the database upgrades to convert from the v4 to the v5 format
 */
declare function convertDatabaseToV5(db: DataStoreBase<any>, _logger: Logger): void;
declare function convertImportToV5(obj: SomeExportv4): SomeExportv4;
declare const _default: {
    upgradeStartup: typeof convertDatabaseToV5;
    upgradeImport: typeof convertImportToV5;
};
export default _default;
