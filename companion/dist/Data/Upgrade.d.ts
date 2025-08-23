import type { DataDatabase } from './Database.js';
import type { SomeExportv6 } from '@companion-app/shared/Model/ExportModel.js';
/**
 * Upgrade the db to the latest version.
 * This has the raw db object before anything else has gotten access, so no need to worry about other components getting confused
 */
export declare function upgradeStartup(db: DataDatabase): void;
/**
 * Upgrade an exported page or full configuration to the latest format
 */
export declare function upgradeImport(obj: any): SomeExportv6;
