import type { DataStoreBase } from '../StoreBase.js';
import type { Logger } from '../../Log/Controller.js';
import type { SomeExportv4 } from '@companion-app/shared/Model/ExportModelv4.js';
import type { SomeExportv6 } from '@companion-app/shared/Model/ExportModel.js';
/**
 * do the database upgrades to convert from the v8 to the v9 format
 */
declare function convertDatabaseToV9(db: DataStoreBase<any>, _logger: Logger): void;
declare function convertImportToV9(obj: SomeExportv4): SomeExportv6;
declare const _default: {
    upgradeStartup: typeof convertDatabaseToV9;
    upgradeImport: typeof convertImportToV9;
};
export default _default;
