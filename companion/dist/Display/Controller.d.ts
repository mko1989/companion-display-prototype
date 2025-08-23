import { EventEmitter } from 'events';
import { DataDatabase } from '../Data/Database.js';
import type { DisplayModel, DisplaySummaryModel } from '@companion-app/shared/Model/Display.js';
interface DisplayControllerEvents {
}
export declare class DisplayController extends EventEmitter<DisplayControllerEvents> {
    #private;
    constructor(db: DataDatabase);
    list(): DisplaySummaryModel[];
    get(id: string): DisplayModel | undefined;
    getByShareId(shareId: string): DisplayModel | undefined;
    create(name: string): string;
    update(model: DisplayModel): boolean;
    delete(id: string): boolean;
    share(id: string, enable: boolean): DisplayModel | undefined;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        list: import("@trpc/server").TRPCQueryProcedure<{
            input: void;
            output: DisplaySummaryModel[];
            meta: object;
        }>;
        get: import("@trpc/server").TRPCQueryProcedure<{
            input: {
                id: string;
            };
            output: DisplayModel | undefined;
            meta: object;
        }>;
        getByShareId: import("@trpc/server").TRPCQueryProcedure<{
            input: {
                shareId: string;
            };
            output: DisplayModel | undefined;
            meta: object;
        }>;
        create: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name?: string | undefined;
            };
            output: string;
            meta: object;
        }>;
        update: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                model: {
                    id: string;
                    name: string;
                    isShared: boolean;
                    widgets: {
                        id: string;
                        type: string;
                        x: number;
                        y: number;
                        w: number;
                        h: number;
                        config: Record<string, unknown>;
                    }[];
                    description?: string | undefined;
                    shareId?: string | undefined;
                    theme?: string | undefined;
                    backgroundColor?: string | undefined;
                    viewport?: {
                        width?: number | undefined;
                        height?: number | undefined;
                    } | null | undefined;
                };
            };
            output: boolean;
            meta: object;
        }>;
        delete: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                id: string;
            };
            output: boolean;
            meta: object;
        }>;
        share: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                id: string;
                enable: boolean;
            };
            output: DisplayModel | undefined;
            meta: object;
        }>;
    }>>;
}
export {};
