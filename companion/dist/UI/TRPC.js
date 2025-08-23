import { initTRPC } from '@trpc/server';
import { on } from 'events';
import LogController from '../Log/Controller.js';
import { nanoid } from 'nanoid';
import { isPackaged } from '../Resources/Util.js';
import { trpcMiddleware as sentryTrpcMiddleware } from '@sentry/node';
// created for each request
export const createTrpcExpressContext = ({ req, res: _res }) => ({
    clientId: nanoid(),
    clientIp: req.ip,
}); // no context
export const createTrpcWsContext = ({ req, res: _res }) => ({
    clientId: nanoid(),
    clientIp: req.socket.remoteAddress,
}); // no context
/**
 * Initialization of tRPC backend
 * Should be done only once per backend!
 */
const t = initTRPC.context().create();
const loggerMiddleware = t.middleware(async ({ ctx, next, path, type }) => {
    const start = Date.now();
    const result = await next();
    const end = Date.now();
    // TODO - putting this outside results in a 'before initialization' loop
    const trpcCallLogger = LogController.createLogger('TRPC/Call');
    // Log the request at varying levels depending on whether companion is packaged or not
    const logLine = `${ctx.clientIp ?? ''} - ${ctx.clientId ?? '-'} "${path}/${type}" ${result.ok ? 200 : result.error.code} in ${end - start}ms`;
    if (isPackaged()) {
        trpcCallLogger.silly(logLine);
    }
    else {
        trpcCallLogger.debug(logLine);
    }
    return result;
});
const sentryMiddleware = t.middleware(sentryTrpcMiddleware({
    attachRpcInput: true,
}));
/**
 * Export reusable router and procedure helpers
 * that can be used throughout the router
 */
export const router = t.router;
export const publicProcedure = t.procedure.use(sentryMiddleware).use(loggerMiddleware);
// export const protectedProcedure = t.procedure
/**
 * Create the root TRPC router
 * @param registry
 * @returns
 */
export function createTrpcRouter(registry) {
    return router({
        appInfo: registry.ui.update.createTrpcRouter(),
        bonjour: registry.services.bonjourDiscovery.createTrpcRouter(),
        actionRecorder: registry.controls.actionRecorder.createTrpcRouter(),
        surfaces: registry.surfaces.createTrpcRouter(),
        surfaceDiscovery: registry.services.surfaceDiscovery.createTrpcRouter(),
        controls: registry.controls.createTrpcRouter(),
        variables: registry.variables.createTrpcRouter(),
        customVariables: registry.variables.custom.createTrpcRouter(),
        pages: registry.page.createTrpcRouter(),
        importExport: registry.importExport.createTrpcRouter(),
        logs: LogController.createTrpcRouter(),
        userConfig: registry.userconfig.createTrpcRouter(),
        connections: registry.instance.createTrpcRouter(),
        cloud: registry.cloud.createTrpcRouter(),
        preview: registry.preview.createTrpcRouter(),
        displays: registry.display.createTrpcRouter(),
    });
}
export function toIterable(ee, key, signal) {
    return on(ee, key, { signal });
}
//# sourceMappingURL=TRPC.js.map