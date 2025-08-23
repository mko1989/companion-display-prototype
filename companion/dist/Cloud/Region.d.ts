import type { CloudController, CloudUIEvents } from './Controller.js';
import type EventEmitter from 'node:events';
/**
 * Functionality for a connection region for cloud control
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @since 2.3.0
 */
export declare class CloudRegion {
    #private;
    /**
     * The state object for the UI
     */
    state: CloudRegionState;
    /**
     * Setup a Bitfocus Cloud region
     * @param cloud - the cloud controller
     * @param id - this unique ID
     * @param data - setup data for the region
     */
    constructor(cloud: CloudController, events: EventEmitter<CloudUIEvents>, id: string, data: {
        host: string;
        name: string;
    });
    /**
     * Disconnect the cloud socket and cleanup
     */
    destroy(): void;
    /**
     * Merge and transmit new state information
     * @param draftState - the updated state(s)
     */
    setState(draftState: Partial<CloudRegionState>): void;
    /**
     * Transmit information to the cloud service
     */
    socketTransmit(channelName: string, data: any): Promise<void>;
    /**
     * Are we enabled and cloud is active?
     * @returns true if enabled and cloud is active
     */
    get isEnabled(): boolean;
    /**
     * Send a ping to the cloud service
     */
    timerTick(): void;
    /**
     * Update the region
     * @param data - setup data for the region
     */
    updateSetup(data: RegionInfo): void;
}
export interface RegionInfo {
    host: string;
    name: string;
}
interface CloudRegionState {
    connected: boolean;
    enabled: boolean;
    loginRetry: number;
    error: string | null;
    id: string;
    name: string;
    pingResults: number;
    cloudActive: boolean;
}
export {};
