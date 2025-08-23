import { Server as HttpServer } from 'http';
import express from 'express';
export declare class UIServer extends HttpServer {
    #private;
    constructor(express: express.Express);
    /**
     *
     */
    rebindHttp(bindIp: string, bindPort: number): void;
}
