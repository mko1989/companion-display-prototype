import type { SurfaceController } from './Controller.js';
import type { DataDatabase } from '../Data/Database.js';
import type { OutboundSurfacesUpdate } from '@companion-app/shared/Model/Surfaces.js';
export declare class SurfaceOutboundController {
    #private;
    constructor(controller: SurfaceController, db: DataDatabase);
    /**
     * Initialize the module, loading the configuration from the db
     * @access public
     */
    init(): void;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<OutboundSurfacesUpdate, void, any>;
            meta: object;
        }>;
        add: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                type: "elgato";
                address: string;
                port?: number | undefined;
                name?: string | undefined;
            };
            output: string;
            meta: object;
        }>;
        remove: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                id: string;
            };
            output: void;
            meta: object;
        }>;
        setName: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                id: string;
                name: string;
            };
            output: void;
            meta: object;
        }>;
        setEnabled: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                id: string;
                enabled: boolean;
            };
            output: void;
            meta: object;
        }>;
    }>>;
    reset(): void;
    quit(): void;
}
