import fs from 'fs-extra';
import path from 'path';
import LogController from '../Log/Controller.js';
import { showErrorMessage, showFatalError } from '../Resources/Util.js';
import { createSqliteDatabase } from './Util.js';
var DatabaseStartupState;
(function (DatabaseStartupState) {
    DatabaseStartupState[DatabaseStartupState["Normal"] = 0] = "Normal";
    DatabaseStartupState[DatabaseStartupState["Reset"] = 1] = "Reset";
    DatabaseStartupState[DatabaseStartupState["RAM"] = 2] = "RAM";
    DatabaseStartupState[DatabaseStartupState["Fatal"] = 3] = "Fatal";
})(DatabaseStartupState || (DatabaseStartupState = {}));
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
export class DataStoreBase {
    logger;
    /**
     * The time to use for the save interval
     */
    backupCycle;
    /**
     * The interval to slowly write a backup to disk to minimise risk of corruption
     */
    backupInterval = 10 * 60 * 1000;
    /**
     * The full backup file path
     */
    cfgBakFile = '';
    /**
     * The full corrupt file path
     */
    cfgCorruptFile = '';
    /**
     * The config directory
     */
    cfgDir;
    /**
     * The full main file path
     */
    cfgFile = '';
    /**
     * The full main legacy file path
     */
    cfgLegacyFile = '';
    /**
     * The default table to dump keys when one isn't specified
     */
    defaultTable;
    /**
     * Flag to tell the <code>backupInternal</code> there's
     * changes to backup to disk
     */
    dirty = false;
    /**
     * Flag if this database was created fresh on this run
     */
    isFirstRun = false;
    /**
     * Timestamp of last save to disk
     */
    lastsave = Date.now();
    /**
     * The name to use for the file and logging
     */
    name = '';
    /**
     * The startup state of the database
     */
    startupState = DatabaseStartupState.Normal;
    /**
     * Saved queries
     */
    tableCache = new Map();
    /**
     * The SQLite database
     */
    store;
    /**
     * This needs to be called in the extending class
     * using <code>super(registry, name, saveInterval, defaults, debug)</code>.
     * @param configDir - the root config directory
     * @param name - the name of the flat file
     * @param defaultTable - the default table for data
     * @param debug - module path to be used in the debugger
     */
    constructor(configDir, name, defaultTable, debug) {
        this.logger = LogController.createLogger(debug);
        this.cfgDir = configDir;
        this.name = name;
        this.defaultTable = defaultTable;
        if (configDir != ':memory:') {
            this.cfgFile = path.join(this.cfgDir, this.name + '.sqlite');
            this.cfgBakFile = path.join(this.cfgDir, this.name + '.sqlite.bak');
            this.cfgCorruptFile = path.join(this.cfgDir, this.name + '.corrupt');
            this.cfgLegacyFile = path.join(this.cfgDir, this.name);
        }
    }
    /**
     * Close the file because we're existing
     */
    close() {
        this.store.close();
    }
    /**
     * @returns the 'is first run' flag
     */
    getIsFirstRun() {
        return this.isFirstRun;
    }
    /**
     * Save a backup of the db
     */
    saveBackup() {
        const timeBefore = performance.now();
        this.store
            ?.backup(`${this.cfgBakFile}`)
            .then(() => {
            // perform a flush of the WAL file. It may be a little aggressive for this to be a TRUNCATE vs FULL, but it ensures the WAL doesn't grow infinitely
            this.store.pragma('wal_checkpoint(TRUNCATE)');
            const saveDuration = performance.now() - timeBefore;
            this.lastsave = Date.now();
            this.dirty = false;
            this.logger.info(`backup complete in ${saveDuration}ms`);
        })
            .catch((err) => {
            this.logger.warn(`backup failed: ${err.message}`);
        });
    }
    /**
     * Setup the save cycle interval
     */
    setBackupCycle() {
        if (this.backupCycle)
            return;
        this.backupCycle = setInterval(() => {
            // See if the database is dirty and needs to be backed up
            if (Date.now() - this.lastsave > this.backupInterval && this.dirty) {
                this.saveBackup();
            }
        }, this.backupInterval);
    }
    /**
     * Register that there are changes in the database that need to be saved as soon as possible
     */
    setDirty() {
        this.dirty = true;
    }
    /**
     * Update the startup state to a new state if that new state is higher
     * @param newState - the new state
     */
    setStartupState(newState) {
        this.startupState = this.startupState > newState ? this.startupState : newState;
    }
    /**
     * Attempt to load the database from disk
     * @access protected
     */
    startSQLite() {
        if (this.cfgDir == ':memory:') {
            this.store = createSqliteDatabase(this.cfgDir);
            this.tableCache.clear();
            this.create();
            this.defaultTableView.get('test');
            this.loadDefaults();
        }
        else {
            if (fs.existsSync(this.cfgFile)) {
                this.logger.silly(`${this.cfgFile} exists. trying to read`);
                try {
                    this.store = this.#createDatabase(this.cfgFile);
                    this.tableCache.clear();
                    this.defaultTableView.get('test');
                }
                catch (_e) {
                    try {
                        try {
                            if (fs.existsSync(this.cfgCorruptFile)) {
                                fs.rmSync(this.cfgCorruptFile);
                            }
                            fs.moveSync(this.cfgFile, this.cfgCorruptFile);
                            this.logger.error(`${this.name} could not be parsed.  A copy has been saved to ${this.cfgCorruptFile}.`);
                        }
                        catch (_e) {
                            this.logger.error(`${this.name} could not be parsed.  A copy could not be saved.`);
                        }
                    }
                    catch (err) {
                        this.logger.silly(`${this.name} load Error making or deleting corrupted backup: ${err}`);
                    }
                    this.startSQLiteWithBackup();
                }
            }
            else if (fs.existsSync(this.cfgBakFile)) {
                this.logger.warn(`${this.name} is missing.  Attempting to recover the configuration.`);
                this.startSQLiteWithBackup();
            }
            else if (fs.existsSync(this.cfgLegacyFile)) {
                try {
                    this.store = this.#createDatabase(this.cfgFile);
                    this.tableCache.clear();
                    this.logger.info(`Legacy ${this.cfgLegacyFile} exists.  Attempting migration to SQLite.`);
                    this.migrateFileToSqlite();
                    this.defaultTableView.get('test');
                }
                catch (e) {
                    this.setStartupState(DatabaseStartupState.Reset);
                    this.logger.error(e.message);
                    this.startSQLiteWithDefaults();
                }
            }
            else {
                this.logger.silly(this.cfgFile, `doesn't exist. loading defaults`);
                this.startSQLiteWithDefaults();
            }
        }
        if (!this.store) {
            try {
                this.store = createSqliteDatabase(':memory:');
                this.tableCache.clear();
                this.setStartupState(DatabaseStartupState.RAM);
                this.create();
                this.defaultTableView.get('test');
                this.loadDefaults();
            }
            catch (_e) {
                this.setStartupState(DatabaseStartupState.Fatal);
            }
        }
        switch (this.startupState) {
            case DatabaseStartupState.Fatal:
                showFatalError('Error starting companion', `Could not create a functional database(${this.name}).  Exiting...`);
                console.error(`Could not create/load database ${this.name}.  Exiting...`);
                break;
            case DatabaseStartupState.RAM:
                showErrorMessage('Error starting companion', `Could not write to database ${this.name}.  Companion is running in RAM and will not be saved upon exiting.`);
                console.error(`Could not create/load database ${this.name}.  Running in RAM`);
                break;
            case DatabaseStartupState.Reset:
                showErrorMessage('Error starting companion', `Could not load database ${this.name}. Resetting configuration.`);
                console.error(`Could not load database ${this.name}.`);
                break;
        }
        this.setBackupCycle();
    }
    #createDatabase(filename) {
        const db = createSqliteDatabase(filename);
        try {
            db.pragma('journal_mode = WAL');
        }
        catch (err) {
            this.logger.warn(`Error setting journal mode: ${err}`);
        }
        return db;
    }
    /**
     * Attempt to load the backup file from disk as a recovery
     */
    startSQLiteWithBackup() {
        if (fs.existsSync(this.cfgBakFile)) {
            this.logger.silly(`${this.cfgBakFile} exists. trying to read`);
            try {
                try {
                    fs.rmSync(this.cfgFile);
                }
                catch (_e) {
                    // Ignore, we are about to replace the file anyway
                }
                fs.copyFileSync(this.cfgBakFile, this.cfgFile);
                this.store = this.#createDatabase(this.cfgFile);
                this.tableCache.clear();
                this.defaultTableView.get('test');
            }
            catch (e) {
                this.setStartupState(DatabaseStartupState.Reset);
                this.logger.error(e.message);
                this.startSQLiteWithDefaults();
            }
        }
        else {
            this.setStartupState(DatabaseStartupState.Reset);
            this.startSQLiteWithDefaults();
        }
    }
    /**
     * Attempt to start a fresh DB and load the defaults
     */
    startSQLiteWithDefaults() {
        try {
            if (fs.existsSync(this.cfgFile)) {
                fs.rmSync(this.cfgFile);
            }
        }
        catch (_e) {
            // Ignore, we are about to replace the file anyway
        }
        finally {
            try {
                this.store = this.#createDatabase(this.cfgFile);
                this.tableCache.clear();
                this.create();
                this.defaultTableView.get('test');
                this.loadDefaults();
            }
            catch (e) {
                this.logger.error(e.message);
            }
        }
    }
    get defaultTableView() {
        return this.getTableView(this.defaultTable);
    }
    getTableView(tableName) {
        if (!tableName || typeof tableName !== 'string')
            throw new Error('Invalid table name');
        const cachedTable = this.tableCache.get(tableName);
        if (cachedTable)
            return cachedTable;
        const newTable = new DataStoreTableView(this.logger, this.store, tableName, () => this.setDirty());
        this.tableCache.set(tableName, newTable);
        return newTable;
    }
}
export class DataStoreTableView {
    #logger;
    #store;
    tableName;
    #triggerDirty;
    #deleteByIdQuery;
    #emptyTableQuery;
    #getAllQuery;
    #getByIdQuery;
    #setByIdQuery;
    constructor(logger, store, tableName, triggerDirty) {
        this.#logger = logger.child({ source: tableName });
        this.#store = store;
        this.tableName = tableName;
        this.#triggerDirty = triggerDirty;
        // Ensure the table exists
        this.#store.prepare(`CREATE TABLE IF NOT EXISTS ${tableName} (id STRING UNIQUE, value STRING);`).run();
        this.#deleteByIdQuery = this.#store.prepare(`DELETE FROM ${tableName} WHERE id = @id`);
        this.#emptyTableQuery = this.#store.prepare(`DELETE FROM ${tableName}`);
        this.#getAllQuery = this.#store.prepare(`SELECT id, value FROM ${tableName}`);
        this.#getByIdQuery = this.#store.prepare(`SELECT value FROM ${tableName} WHERE id = @id`);
        this.#setByIdQuery = this.#store.prepare(`INSERT INTO ${tableName} (id, value) VALUES (@id, @value) ON CONFLICT(id) DO UPDATE SET value = @value`);
    }
    validateKey(key) {
        if (!key || typeof key !== 'string')
            throw new Error('Invalid key');
    }
    /**
     * Get all rows from the table
     */
    all() {
        // TODO - how to make this safe for json vs string?
        const out = {};
        this.#logger.silly(`Get table`);
        try {
            const rows = this.#getAllQuery.all();
            for (const record of rows) {
                try {
                    // @ts-expect-error can't use as index
                    out[record.id] = JSON.parse(record.value);
                }
                catch (_e) {
                    // @ts-expect-error can't use as index
                    out[record.id] = record.value;
                }
            }
        }
        catch (e) {
            this.#logger.warn(`Error getting: ${e.message}`);
        }
        return out;
    }
    getTableKeyRaw(key) {
        this.#logger.silly(`Get table key: ${key}`);
        try {
            const row = this.#getByIdQuery.get({ id: key });
            return row?.value;
        }
        catch (e) {
            this.#logger.warn(`Error getting ${key}: ${e.message}`);
            return undefined;
        }
    }
    /**
     * Save/update a key/value pair to a table
     * @param key - the key to save under
     * @param value - the object to save
     */
    setTableKeyRaw(key, value) {
        this.#logger.silly(`Set table key ${key} - ${value}`);
        try {
            this.#setByIdQuery.run({ id: key, value: value });
        }
        catch (e) {
            this.#logger.warn(`Error updating ${key}: ${e.message}`);
        }
        this.#triggerDirty();
    }
    /**
     * Get a value from the table
     * @param id - the key to be retrieved
     */
    get(id) {
        this.validateKey(id);
        const value = this.getTableKeyRaw(id);
        if (!value)
            return undefined;
        try {
            return JSON.parse(value);
        }
        catch (e) {
            this.#logger.warn(`Error parsing ${id}: ${e.message}`);
            return undefined;
        }
    }
    /**
     * Get a value from the table or set a default value
     * @param id - the key to be retrieved
     * @param defaultValue - the default value to store if the key doesn't exist
     */
    getOrDefault(id, defaultValue) {
        this.validateKey(id);
        const value = this.getTableKeyRaw(id);
        if (value === undefined) {
            this.setTableKeyRaw(id, JSON.stringify(defaultValue));
            return defaultValue;
        }
        try {
            return JSON.parse(value);
        }
        catch (e) {
            this.#logger.warn(`Error parsing ${String(id)}: ${e.message}`);
            return defaultValue;
        }
    }
    /**
     * Get a value from the table or set a default value
     * @param id - the key to be retrieved
     * @param defaultValue - the default value to store if the key doesn't exist
     */
    getPrimitiveOrDefault(id, defaultValue) {
        this.validateKey(id);
        const value = this.getTableKeyRaw(id);
        if (value === undefined) {
            this.setTableKeyRaw(id, defaultValue);
            return defaultValue;
        }
        return value; // The types match, but TS doesn't know that
    }
    /**
     * Set a value in the table
     * @param id - the key to be set
     * @param value - the value to be set
     */
    set(id, value) {
        this.validateKey(id);
        this.setTableKeyRaw(id, JSON.stringify(value));
    }
    /**
     * Set a value in the table
     * @param id - the key to be set
     * @param value - the value to be set
     */
    setPrimitive(id, value) {
        this.validateKey(id);
        this.setTableKeyRaw(id, value);
    }
    /**
     * Delete a value from the table
     * @param id - the key to be deleted
     */
    delete(id) {
        this.validateKey(id);
        this.#logger.silly(`Delete key: ${id}`);
        try {
            this.#deleteByIdQuery.run({ id });
        }
        catch (e) {
            this.#logger.warn(`Error deleting ${id}: ${e.message}`);
        }
        this.#triggerDirty();
    }
    /**
     * Clear all values from the table
     */
    clear() {
        this.#logger.silly(`Empty table`);
        try {
            this.#emptyTableQuery.run();
        }
        catch (e) {
            this.#logger.warn(`Error emptying: ${e.message}`);
        }
        this.#triggerDirty();
    }
}
//# sourceMappingURL=StoreBase.js.map