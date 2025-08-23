import type { SurfaceController } from '../Surface/Controller.js';
import type { InstanceController } from '../Instance/Controller.js';
import type { AppInfo } from '../Registry.js';
export declare class DataMetrics {
    #private;
    constructor(appInfo: AppInfo, surfacesController: SurfaceController, instancesController: InstanceController);
    /**
     * Start the reporting cycle
     */
    startCycle(): void;
}
