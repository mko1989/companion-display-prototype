import Express from 'express';
export declare class UIExpress {
    #private;
    readonly app: import("express-serve-static-core").Express;
    constructor(internalApiRouter: Express.Router);
    /**
     * Set a new router as the ApiRouter
     */
    set apiRouter(router: Express.Router);
    /**
     * Set a new router as the legacyApiRouter
     */
    set legacyApiRouter(router: Express.Router);
    /**
     * Set a new router as the connectionApiRouter
     */
    set connectionApiRouter(router: Express.Router);
}
