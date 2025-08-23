import type { SurfaceHandler } from './Handler.js';
export declare class SurfaceFirmwareUpdateCheck {
    #private;
    constructor(surfaceHandlers: Map<string, SurfaceHandler | null>, updateDevicesList: () => void);
    /**
     * Trigger a check for updates for a specific surface
     * @param surface Surface to check for updates
     */
    triggerCheckSurfaceForUpdates(surface: SurfaceHandler): void;
}
