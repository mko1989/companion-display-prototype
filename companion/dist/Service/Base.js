import LogController from '../Log/Controller.js';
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
export class ServiceBase {
    logger;
    userconfig;
    /**
     * Flag to track if the module is currently enabled
     */
    currentState = false;
    /**
     * The user config setting to track if the module should be enabled/disabled
     */
    enableConfig;
    /**
     * Flag to track if the module is setup and ready to be enabled
     */
    initialized = false;
    /**
     * The user config setting to track if the module should be enabled/disabled
     */
    portConfig;
    /**
     * The port number to use for this service
     */
    port = 0;
    /**
     * This needs to be called in the extending class
     * using <code>super(registry, 'module_name', 'module_path', enableConfig, portConfig)</code>.
     * @param userconfig - the userconfig store
     * @param debugNamespace - module path to be used in the debugger
     * @param enableConfig - the key for the userconfig that sets if the module is enabled or disabled
     * @param portConfig - the key for the userconfig that sets the service ports
     */
    constructor(userconfig, debugNamespace, enableConfig, portConfig) {
        this.logger = LogController.createLogger(debugNamespace);
        this.userconfig = userconfig;
        this.enableConfig = enableConfig;
        this.portConfig = portConfig;
    }
    /**
     * Kill the socket, if exists.
     */
    disableModule() {
        if (this.currentState) {
            try {
                this.currentState = false;
                this.close();
                this.logger.info(`Stopped listening on port ${this.port}`);
            }
            catch (e) {
                this.logger.silly(`Could not stop listening: ${e.message}`);
            }
        }
    }
    /**
     * Call to enable the socket if the module is initialized.
     */
    enableModule() {
        if (this.initialized === true) {
            try {
                this.listen();
            }
            catch (e) {
                this.logger.error(`Error listening: ${e.message}`);
            }
        }
    }
    /**
     * Process a socket error and disable the module.
     */
    // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
    handleSocketError(e) {
        let message;
        let disable = false;
        switch (e.code) {
            case 'EADDRINUSE':
                message = `Port ${this.port} already in use.`;
                disable = true;
                break;
            case 'EACCES':
                message = `Access to port ${this.port} denied.`;
                disable = true;
                break;
            default:
                message = e.message;
        }
        this.logger.error(message);
        if (disable === true) {
            this.disableModule();
        }
    }
    /**
     * Initialize and enable the socket if defaults allow.
     */
    init() {
        this.initialized = true;
        if (!this.enableConfig || (this.enableConfig && this.userconfig.getKey(this.enableConfig) === true)) {
            this.enableModule();
        }
    }
    /**
     * Stop and restart the module, if enabled.
     */
    restartModule() {
        this.disableModule();
        if (!this.enableConfig || (this.enableConfig && this.userconfig.getKey(this.enableConfig) === true)) {
            this.enableModule();
        }
    }
    /**
     * Process an updated userconfig value and enable/disable the module, if necessary.
     * @param key - the saved key
     * @param value - the saved value
     */
    updateUserConfig(key, value) {
        if (this.enableConfig !== undefined && key == this.enableConfig) {
            if (this.currentState == false && value == true) {
                this.enableModule();
            }
            else if (this.currentState == true && value == false) {
                this.disableModule();
            }
        }
        else if (this.portConfig !== undefined && key == this.portConfig) {
            if (this.currentState == true) {
                this.disableModule();
                this.port = Number(value);
                this.enableModule();
            }
            else {
                this.port = Number(value);
            }
        }
    }
}
//# sourceMappingURL=Base.js.map