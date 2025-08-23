import type { AppInfo } from '../Registry.js';
import type { Server as HttpServer } from 'http';
import type { Server as HttpsServer } from 'https';
import { AppRouter } from './TRPC.js';
export declare class UIHandler {
    #private;
    constructor(_appInfo: AppInfo, http: HttpServer);
    /**
     * Bind to the https server
     */
    bindToHttps(https: HttpsServer): void;
    bindTrpcRouter(trpcRouter: AppRouter, onConnection: () => void): void;
    close(): void;
}
