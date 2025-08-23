import type { DataStoreBase } from '../StoreBase.js';
import type { Logger } from '../../Log/Controller.js';
import type { SomeExportv4 } from '@companion-app/shared/Model/ExportModelv4.js';
import type { SomeExportv6 } from '@companion-app/shared/Model/ExportModel.js';
/**
 * do the database upgrades to convert from the v4 to the v5 format
 */
declare function convertDatabaseToV6(db: DataStoreBase<any>, _logger: Logger): void;
declare function convertImportToV6(obj: SomeExportv4): SomeExportv6;
declare const _default: {
    upgradeStartup: typeof convertDatabaseToV6;
    upgradeImport: typeof convertImportToV6;
};
export default _default;
