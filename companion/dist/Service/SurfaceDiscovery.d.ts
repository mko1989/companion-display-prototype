import { ServiceBase } from './Base.js';
import type { CompanionExternalAddresses, SurfacesDiscoveryUpdate } from '@companion-app/shared/Model/Surfaces.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
/**
 * Class providing the discovery of Satellite Surface.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 3.4.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ServiceSurfaceDiscovery extends ServiceBase {
    #private;
    constructor(userconfig: DataUserConfig);
    listen(): void;
    close(): void;
    /**
     * Kill the socket, if exists.
     * @access protected
     * @override
     */
    protected disableModule(): void;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        externalAddresses: import("@trpc/server").TRPCQueryProcedure<{
            input: void;
            output: CompanionExternalAddresses;
            meta: object;
        }>;
        /**
         * Returns a failure reason, or null if successful.
         */
        setupSatellite: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                satelliteInfo: {
                    name: string;
                    addresses: string[];
                    port: number;
                };
                companionAddress: string;
            };
            output: "request failed" | null;
            meta: object;
        }>;
        watchForSurfaces: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<SurfacesDiscoveryUpdate, any, any>;
            meta: object;
        }>;
    }>>;
}
