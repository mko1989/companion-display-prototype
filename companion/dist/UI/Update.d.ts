import type { AppInfo } from '../Registry.js';
import type { AppUpdateInfo } from '@companion-app/shared/Model/Common.js';
export declare class UIUpdate {
    #private;
    constructor(appInfo: AppInfo);
    startCycle(): void;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("./TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        version: import("@trpc/server").TRPCQueryProcedure<{
            input: void;
            output: {
                appVersion: string;
                appBuild: string;
            };
            meta: object;
        }>;
        updateInfo: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<AppUpdateInfo, void, any>;
            meta: object;
        }>;
    }>>;
}
