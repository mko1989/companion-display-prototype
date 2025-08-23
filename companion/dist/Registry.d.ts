import { CloudController } from './Cloud/Controller.js';
import { ControlsController } from './Controls/Controller.js';
import { GraphicsController } from './Graphics/Controller.js';
import { DataDatabase } from './Data/Database.js';
import { DataUserConfig } from './Data/UserConfig.js';
import { InstanceController } from './Instance/Controller.js';
import { InternalController } from './Internal/Controller.js';
import { PageController } from './Page/Controller.js';
import { ServiceController } from './Service/Controller.js';
import { SurfaceController } from './Surface/Controller.js';
import { UIController } from './UI/Controller.js';
import { VariablesController } from './Variables/Controller.js';
import { ImportExportController } from './ImportExport/Controller.js';
import type { PackageJson } from 'type-fest';
import { PreviewController } from './Preview/Controller.js';
import { DisplayController } from './Display/Controller.js';
/**
 * The core controller that sets up all the controllers needed
 * for the app.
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
export declare class Registry {
    #private;
    /**
     * The cloud controller
     */
    cloud: CloudController;
    /**
     * The core controls controller
     */
    controls: ControlsController;
    /**
     * The core database library
     */
    readonly db: DataDatabase;
    /**
     * The core graphics controller
     */
    graphics: GraphicsController;
    /**
     * The core instance controller
     */
    instance: InstanceController;
    /**
     * The core page controller
     */
    page: PageController;
    /**
     * The core page controller
     */
    preview: PreviewController;
    /**
     * The display controller
     */
    display: DisplayController;
    /**
     * The core service controller
     */
    services: ServiceController;
    /**
     * The core device controller
     */
    surfaces: SurfaceController;
    /**
     * The core user config manager
     */
    readonly userconfig: DataUserConfig;
    /**
     * The 'internal' module
     */
    internalModule: InternalController;
    importExport: ImportExportController;
    /**
     * The 'ui' controller
     */
    readonly ui: UIController;
    readonly variables: VariablesController;
    /**
     * Create a new application <code>Registry</code>
     * @param configDir - the configuration path
     * @param modulesDir - the path for storing modules
     * @param machineId - the machine uuid
     */
    constructor(configDir: string, modulesDir: string, machineId: string);
    /**
     * Startup the application
     * @param extraModulePath - extra directory to search for modules
     * @param bindIp
     * @param bindPort
     */
    ready(extraModulePath: string, bindIp: string, bindPort: number): Promise<void>;
    /**
     * Request application exit
     */
    exit(fromInternal: boolean, restart: boolean): void;
    /**
     * Rebind the http server to an ip and port (https will update to the same ip if running)
     */
    rebindHttp(bindIp: string, bindPort: number): void;
}
export interface AppInfo {
    /** The current config directory */
    configDir: string;
    /** The base directory for storing installed modules */
    modulesDir: string;
    machineId: string;
    appVersion: string;
    appBuild: string;
    pkgInfo: PackageJson;
}
