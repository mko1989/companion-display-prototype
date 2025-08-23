import { RegionInfo } from './Region.js';
import type { AppInfo } from '../Registry.js';
import type { DataCache } from '../Data/Cache.js';
import type { DataDatabase } from '../Data/Database.js';
import type { IPageStore } from '../Page/Store.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { GraphicsController } from '../Graphics/Controller.js';
import { CloudRegionState } from '@companion-app/shared/Model/Cloud.js';
/**
 * The class that manages the Bitfocus Cloud functionality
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
interface CloudAuthData {
    token: string;
    user: string;
    connections: {
        [region: string]: boolean;
    };
    cloudActive: boolean;
}
export type CloudUIEvents = {
    cloudState: [CloudControllerState];
    [id: `regionState:${string}`]: [CloudRegionState | null];
};
export declare class CloudController {
    #private;
    readonly appInfo: AppInfo;
    readonly controls: ControlsController;
    readonly pageStore: IPageStore;
    /**
     * A clist of known cloud regions
     */
    static availableRegions: {
        [region: string]: RegionInfo;
    };
    /**
     * The cloud data store
     */
    data: CloudAuthData;
    /**
     * Protocol version
     */
    readonly protocolVersion = 1;
    /**
     * The current comapnion ID
     */
    readonly companionId: string;
    /**
     * Array of known client IDs, with their last seen time
     */
    knownIds: Map<string, number>;
    /**
     * Time of last client ID cleanup
     */
    lastKnownIdCleanup: number;
    /**
     * The state object for the UI
     */
    state: CloudControllerState;
    constructor(appInfo: AppInfo, db: DataDatabase, cache: DataCache, controls: ControlsController, graphics: GraphicsController, pageStore: IPageStore);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watchState: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<CloudControllerState, void, any>;
            meta: object;
        }>;
        setCloudActive: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                active: boolean;
            };
            output: void;
            meta: object;
        }>;
        regenerateUUID: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        login: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                email: string;
                password: string;
            };
            output: void;
            meta: object;
        }>;
        logout: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        watchRegionState: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                regionId: string;
            };
            output: AsyncIterable<CloudRegionState | null, void, any>;
            meta: object;
        }>;
        setRegionEnabled: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                regionId: string;
                enabled: boolean;
            };
            output: void;
            meta: object;
        }>;
    }>>;
    /**
     * Disconnect and cleanup all the regions
     */
    destroy(): void;
    /**
     * Get the current bank database
     * @returns the bank database
     */
    getBanks(): object[];
    /**
     * Save region enable state information
     */
    saveConnection(region: string, enabled: boolean): void;
}
export interface CloudControllerState {
    uuid: string;
    authenticating: boolean;
    authenticated: boolean;
    authenticatedAs: string;
    ping: boolean;
    regions: string[];
    tryUsername: string;
    tryPassword: string;
    error: null | string;
    cloudActive: boolean;
    canActivate: boolean;
}
export {};
