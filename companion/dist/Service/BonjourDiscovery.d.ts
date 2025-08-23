import { ServiceBase } from './Base.js';
import type { ClientBonjourEvent } from '@companion-app/shared/Model/Common.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { InstanceController } from '../Instance/Controller.js';
/**
 * Class providing Bonjour discovery for modules.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 3.1.0
 * @copyright 2023 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ServiceBonjourDiscovery extends ServiceBase {
    #private;
    constructor(userconfig: DataUserConfig, instanceController: InstanceController);
    /**
     * Start the service if it is not already running
     */
    protected listen(): void;
    /**
     * Close the socket before deleting it
     * @access protected
     */
    protected close(): void;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watchQuery: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                connectionId: string;
                queryId: string;
            };
            output: AsyncIterable<ClientBonjourEvent, void, any>;
            meta: object;
        }>;
    }>>;
}
