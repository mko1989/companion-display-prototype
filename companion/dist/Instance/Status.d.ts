import { EventEmitter } from 'events';
import type { ConnectionStatusEntry, ConnectionStatusUpdate } from '@companion-app/shared/Model/Common.js';
export interface InstanceStatusEvents {
    status_change: [statuses: Record<string, ConnectionStatusEntry>];
    uiChange: [change: ConnectionStatusUpdate];
}
export declare class InstanceStatus extends EventEmitter<InstanceStatusEvents> {
    #private;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<ConnectionStatusUpdate, void, any>;
            meta: object;
        }>;
    }>>;
    /**
     * Update the status of a connection
     */
    updateInstanceStatus(connectionId: string, level: string | null, msg: string | null): void;
    /**
     * Get the status of an instance
     */
    getConnectionStatus(connectionId: string): ConnectionStatusEntry | undefined;
    /**
     * Forget the status of an instance
     */
    forgetConnectionStatus(connectionId: string): void;
}
