import { Logger } from '../../Log/Controller.js';
/**
 * Abstract class to be extended by the flat file DB classes.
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
export declare class DataLegacyStoreBase {
    protected readonly logger: Logger;
    /**
     * The full backup file path
     */
    private readonly cfgBakFile;
    /**
     * The config directory
     */
    private readonly cfgDir;
    /**
     * The full main file path
     */
    private readonly cfgFile;
    /**
     * The name to use for the file and logging
     */
    private readonly name;
    /**
     * The flat file DB in RAM
     */
    store: Record<string, any>;
    /**
     * This needs to be called in the extending class
     * using <code>super(registry, name, debug)</code>.
     * @param configDir - the root config directory
     * @param name - the name of the flat file
     * @param debug - module path to be used in the debugger
     */
    constructor(configDir: string, name: string, debug: string);
    /**
     * Get the entire database
     * @param clone - <code>true</code> if a clone is needed instead of a link
     * @returns the database
     */
    getAll(clone?: boolean): any;
    /**
     * Get a value from the database
     * @param key - the key to be retrieved
     * @param defaultValue - the default value to use if the key doesn't exist
     * @param clone - <code>true</code> if a clone is needed instead of a link
     */
    getKey(key: string, defaultValue?: any, clone?: boolean): any;
    /**
     * Attempt to load the database from disk
     * @access protected
     */
    protected loadSync(): void;
    /**
     * Attempt to load the backup file from disk as a recovery
     */
    protected loadBackupSync(): void;
}
