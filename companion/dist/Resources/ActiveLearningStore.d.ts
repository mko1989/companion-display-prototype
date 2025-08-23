import { ActiveLearnUpdate } from '@companion-app/shared/Model/ActiveLearn.js';
/**
 * Store for managing active learning requests
 */
export declare class ActiveLearningStore {
    #private;
    constructor();
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<ActiveLearnUpdate, void, any>;
            meta: object;
        }>;
    }>>;
    /**
     * Run a learn request within a lock to prevent concurrent learning
     * @param id - The unique identifier for the learn request
     * @param callback - Callback that returns a promise to execute the learning logic
     * @returns Promise that resolves to true if learning was successful
     */
    runLearnRequest(id: string, callback: () => Promise<void>): Promise<void>;
}
