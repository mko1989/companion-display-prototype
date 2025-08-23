import { TrpcContext } from '../UI/TRPC.js';
export type MultipartUploaderApi<TRes> = ReturnType<MultipartUploader<TRes>['createTrpcRouter']>;
export declare class MultipartUploader<TRes> {
    #private;
    constructor(logPrefix: string, maxUploadSize: number, sessionCompleteCallback: (name: string, data: Buffer, updateProgress: (percent: number) => void, ctx: TrpcContext) => Promise<TRes>);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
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
            output: TRes;
            meta: object;
        }>;
    }>>;
    initSession(name: string, size: number): string | null;
    addChunk(sessionId: string, offset: number, data: Uint8Array): number | null;
    completeSession(sessionId: string, expectedChecksum: string): Buffer | null;
    cancelSession(sessionId: string): boolean;
}
