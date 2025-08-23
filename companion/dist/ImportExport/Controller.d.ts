import type express from 'express';
import type { AppInfo } from '../Registry.js';
import { type ClientImportObject, type ConnectionRemappings } from '@companion-app/shared/Model/ImportExport.js';
import type { InstanceController } from '../Instance/Controller.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { VariablesController } from '../Variables/Controller.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { PageController } from '../Page/Controller.js';
import type { SurfaceController } from '../Surface/Controller.js';
import type { GraphicsController } from '../Graphics/Controller.js';
import type { InternalController } from '../Internal/Controller.js';
import type { DataDatabase } from '../Data/Database.js';
export declare class ImportExportController {
    #private;
    constructor(appInfo: AppInfo, apiRouter: express.Router, db: DataDatabase, controls: ControlsController, graphics: GraphicsController, instance: InstanceController, internalModule: InternalController, page: PageController, surfaces: SurfaceController, userconfig: DataUserConfig, variablesController: VariablesController);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        prepareImport: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watchProgress: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    sessionId: string;
                };
                output: AsyncIterable<number | null, void, any>;
                meta: object;
            }>;
            start: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    name: string;
                    size: number;
                };
                output: string;
                meta: object;
            }>;
            cancel: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                };
                output: void;
                meta: object;
            }>;
            uploadChunk: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                    offset: number;
                    data: string;
                };
                output: number;
                meta: object;
            }>;
            complete: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                    expectedChecksum: string;
                };
                output: [string | null, ClientImportObject | null];
                meta: object;
            }>;
        }>>;
        backupRules: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            runBackupNow: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    ruleId: string;
                };
                output: void;
                meta: object;
            }>;
            deleteBackupFile: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    ruleId: string;
                    filePath: string;
                };
                output: boolean;
                meta: object;
            }>;
            updateRuleField: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    ruleId: string;
                    field: string;
                    value: unknown;
                };
                output: boolean;
                meta: object;
            }>;
            createRule: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    name: string;
                };
                output: string;
                meta: object;
            }>;
            deleteRule: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    ruleId: string;
                };
                output: boolean;
                meta: object;
            }>;
            reorderRules: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    ruleId: string;
                    targetId: string;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
        importExportTaskStatus: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<"reset" | "import" | null, void, any>;
            meta: object;
        }>;
        abort: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        resetConfiguration: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                buttons: boolean;
                connections: boolean;
                surfaces: boolean;
                triggers: boolean;
                customVariables: boolean;
                userconfig: boolean;
            };
            output: "ok";
            meta: object;
        }>;
        controlPreview: import("@trpc/server").TRPCQueryProcedure<{
            input: {
                location: unknown;
            };
            output: string | null;
            meta: object;
        }>;
        importSinglePage: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                targetPage: number;
                sourcePage: number;
                connectionIdRemapping: Record<string, string | undefined>;
            };
            output: ConnectionRemappings;
            meta: object;
        }>;
        importTriggers: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                selectedTriggerIds: string[];
                connectionIdRemapping: Record<string, string | undefined>;
                replaceExisting: boolean;
            };
            output: ConnectionRemappings;
            meta: object;
        }>;
        importFull: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                config: {
                    buttons: boolean;
                    surfaces: boolean;
                    triggers: boolean;
                    customVariables: boolean;
                } | null;
                fullReset: boolean;
            };
            output: void;
            meta: object;
        }>;
    }>>;
}
