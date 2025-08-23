import type { DataStoreBase } from '../StoreBase.js';
import type { Logger } from '../../Log/Controller.js';
import type { SomeExportv4 } from '@companion-app/shared/Model/ExportModelv4.js';
import type { SomeExportv6 } from '@companion-app/shared/Model/ExportModel.js';
/**
 * do the database upgrades to convert from the v6 to the v7 format
 */
declare function convertDatabaseToV7(db: DataStoreBase<any>, _logger: Logger): void;
declare function convertImportToV7(obj: SomeExportv4): SomeExportv6;
declare const _default: {
    upgradeStartup: typeof convertDatabaseToV7;
    upgradeImport: typeof convertImportToV7;
};
export default _default;
