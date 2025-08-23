import { Database as SQLiteDB } from 'better-sqlite3';
import { Logger } from '../Log/Controller.js';
declare enum DatabaseStartupState {
    Normal = 0,
    Reset = 1,
    RAM = 2,
    Fatal = 3
}
/**
 * Abstract class to be extended by the DB classes.
 * See {@link DataCache} and {@link DataDatabase}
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
export declare abstract class DataStoreBase<TDefaultTableContent extends Record<string, any>> {
    #private;
    protected readonly logger: Logger;
    /**
     * The time to use for the save interval
     */
    private backupCycle;
    /**
     * The interval to slowly write a backup to disk to minimise risk of corruption
     */
    private readonly backupInterval;
    /**
     * The full backup file path
     */
    private readonly cfgBakFile;
    /**
     * The full corrupt file path
     */
    private readonly cfgCorruptFile;
    /**
     * The config directory
     */
    readonly cfgDir: string;
    /**
     * The full main file path
     */
    private readonly cfgFile;
    /**
     * The full main legacy file path
     */
    private readonly cfgLegacyFile;
    /**
     * The default table to dump keys when one isn't specified
     */
    protected readonly defaultTable: string;
    /**
     * Flag to tell the <code>backupInternal</code> there's
     * changes to backup to disk
     */
    private dirty;
    /**
     * Flag if this database was created fresh on this run
     */
    protected isFirstRun: boolean;
    /**
     * Timestamp of last save to disk
     */
    private lastsave;
    /**
     * The name to use for the file and logging
     */
    protected readonly name: string;
    /**
     * The startup state of the database
     */
    protected startupState: DatabaseStartupState;
    /**
     * Saved queries
     */
    private tableCache;
    /**
     * The SQLite database
     */
    store: SQLiteDB;
    /**
     * This needs to be called in the extending class
     * using <code>super(registry, name, saveInterval, defaults, debug)</code>.
     * @param configDir - the root config directory
     * @param name - the name of the flat file
     * @param defaultTable - the default table for data
     * @param debug - module path to be used in the debugger
     */
    constructor(configDir: string, name: string, defaultTable: string, debug: string);
    /**
     * Create the database tables
     */
    protected abstract create(): void;
    /**
     * Close the file because we're existing
     */
    close(): void;
    /**
     * @returns the 'is first run' flag
     */
    getIsFirstRun(): boolean;
    /**
     * Save the defaults since a file could not be found/loaded/parsed
     */
    protected abstract loadDefaults(): void;
    /**
     * Load the old file driver and migrate to SQLite
     */
    protected abstract migrateFileToSqlite(): void;
    /**
     * Save a backup of the db
     */
    private saveBackup;
    /**
     * Setup the save cycle interval
     */
    private setBackupCycle;
    /**
     * Register that there are changes in the database that need to be saved as soon as possible
     */
    protected setDirty(): void;
    /**
     * Update the startup state to a new state if that new state is higher
     * @param newState - the new state
     */
    protected setStartupState(newState: DatabaseStartupState): void;
    /**
     * Attempt to load the database from disk
     * @access protected
     */
    protected startSQLite(): void;
    /**
     * Attempt to load the backup file from disk as a recovery
     */
    private startSQLiteWithBackup;
    /**
     * Attempt to start a fresh DB and load the defaults
     */
    private startSQLiteWithDefaults;
    get defaultTableView(): DataStoreTableView<TDefaultTableContent>;
    getTableView<TableContent extends Record<string, any>>(tableName: string): DataStoreTableView<TableContent>;
}
type ValueIfJsonEncodable<T> = T extends number | {
    [key: string]: any;
} ? T : never;
type ValueIfString<T> = T extends string ? T : never;
export declare class DataStoreTableView<TableContent extends Record<string, any>> {
    #private;
    readonly tableName: string;
    constructor(logger: Logger, store: SQLiteDB, tableName: string, triggerDirty: () => void);
    private validateKey;
    /**
     * Get all rows from the table
     */
    all(): TableContent;
    private getTableKeyRaw;
    /**
     * Save/update a key/value pair to a table
     * @param key - the key to save under
     * @param value - the object to save
     */
    private setTableKeyRaw;
    /**
     * Get a value from the table
     * @param id - the key to be retrieved
     */
    get<T extends keyof TableContent>(id: T): ValueIfJsonEncodable<TableContent[T]> | undefined;
    /**
     * Get a value from the table or set a default value
     * @param id - the key to be retrieved
     * @param defaultValue - the default value to store if the key doesn't exist
     */
    getOrDefault<T extends keyof TableContent>(id: T, defaultValue: ValueIfJsonEncodable<TableContent[T]>): ValueIfJsonEncodable<TableContent[T]>;
    /**
     * Get a value from the table or set a default value
     * @param id - the key to be retrieved
     * @param defaultValue - the default value to store if the key doesn't exist
     */
    getPrimitiveOrDefault<T extends keyof TableContent>(id: T, defaultValue: ValueIfString<TableContent[T]>): ValueIfString<TableContent[T]>;
    /**
     * Set a value in the table
     * @param id - the key to be set
     * @param value - the value to be set
     */
    set<T extends keyof TableContent>(id: T, value: ValueIfJsonEncodable<TableContent[T]>): void;
    /**
     * Set a value in the table
     * @param id - the key to be set
     * @param value - the value to be set
     */
    setPrimitive<T extends keyof TableContent>(id: T, value: ValueIfString<TableContent[T]>): void;
    /**
     * Delete a value from the table
     * @param id - the key to be deleted
     */
    delete(id: keyof TableContent): void;
    /**
     * Clear all values from the table
     */
    clear(): void;
}
export {};
