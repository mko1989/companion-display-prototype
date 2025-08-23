import type { UserConfigModel } from '@companion-app/shared/Model/UserConfigModel.js';
import { type Logger } from '../Log/Controller.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
/**
 * Abstract class providing base functionality for services.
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
export declare abstract class ServiceBase {
    protected readonly logger: Logger;
    protected readonly userconfig: DataUserConfig;
    /**
     * Flag to track if the module is currently enabled
     */
    protected currentState: boolean;
    /**
     * The user config setting to track if the module should be enabled/disabled
     */
    protected readonly enableConfig: keyof UserConfigModel | null;
    /**
     * Flag to track if the module is setup and ready to be enabled
     */
    protected initialized: boolean;
    /**
     * The user config setting to track if the module should be enabled/disabled
     */
    protected readonly portConfig: keyof UserConfigModel | null;
    /**
     * The port number to use for this service
     */
    protected port: number;
    /**
     * This needs to be called in the extending class
     * using <code>super(registry, 'module_name', 'module_path', enableConfig, portConfig)</code>.
     * @param userconfig - the userconfig store
     * @param debugNamespace - module path to be used in the debugger
     * @param enableConfig - the key for the userconfig that sets if the module is enabled or disabled
     * @param portConfig - the key for the userconfig that sets the service ports
     */
    constructor(userconfig: DataUserConfig, debugNamespace: string, enableConfig: keyof UserConfigModel | null, portConfig: keyof UserConfigModel | null);
    /**
     * Close the socket before deleting it
     */
    protected abstract close(): void;
    /**
     * Kill the socket, if exists.
     */
    protected disableModule(): void;
    /**
     * Call to enable the socket if the module is initialized.
     */
    protected enableModule(): void;
    /**
     * Process a socket error and disable the module.
     */
    protected handleSocketError(e: any): void;
    /**
     * Initialize and enable the socket if defaults allow.
     */
    protected init(): void;
    /**
     * Start the service if it is not already running
     */
    protected abstract listen(): void;
    /**
     * Stop and restart the module, if enabled.
     */
    protected restartModule(): void;
    /**
     * Process an updated userconfig value and enable/disable the module, if necessary.
     * @param key - the saved key
     * @param value - the saved value
     */
    updateUserConfig(key: string, value: boolean | number | string): void;
}
