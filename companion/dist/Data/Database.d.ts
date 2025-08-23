import { DataStoreBase } from './StoreBase.js';
import type { UserConfigModel } from '@companion-app/shared/Model/UserConfigModel.js';
export interface DataDatabaseDefaultTable {
    page_config_version: number;
    userconfig: UserConfigModel;
}
/**
 * The class that manages the applications's main database
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 1.0.4
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class DataDatabase extends DataStoreBase<DataDatabaseDefaultTable> {
    /**
     * @param configDir - the root config directory
     */
    constructor(configDir: string);
    /**
     * Create the database tables
     */
    protected create(): void;
    /**
     * Save the defaults since a file could not be found/loaded/parsed
     */
    protected loadDefaults(): void;
    /**
     * Load the old file driver and migrate to SQLite
     */
    protected migrateFileToSqlite(): void;
    /**
     * Create a backup copy of the database to the specified path
     * @param filePath Path to save the backup
     * @returns Promise resolving to the file size in bytes
     */
    createBackup(filePath: string): Promise<number>;
}
