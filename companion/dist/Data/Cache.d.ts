import { DataStoreBase } from './StoreBase.js';
import type { ModuleStoreListCacheStore } from '@companion-app/shared/Model/ModulesStore.js';
export interface DataCacheDefaultTable {
    cloud_servers: Record<string, unknown>;
    module_store_list: ModuleStoreListCacheStore;
}
/**
 * The class that manages the applications's disk cache
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 2.3.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class DataCache extends DataStoreBase<DataCacheDefaultTable> {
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
     * Skip loading migrating the old DB to SQLite
     */
    protected migrateFileToSqlite(): void;
}
