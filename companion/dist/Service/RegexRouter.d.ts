type RouteReturnType = string | undefined | void;
/**
 * Handler for a route
 */
type RouteHandler = (match: RegExpExecArray, ...args: any[]) => RouteReturnType | Promise<RouteReturnType>;
type PathRouteHandler = (match: Record<string, string>, ...args: any[]) => RouteReturnType | Promise<RouteReturnType>;
/**
 * Default route handler
 */
type DefaultRouteHandler = (path: string, ...args: any[]) => string | undefined;
export declare class RegexRouter {
    #private;
    constructor(defaultHandler?: DefaultRouteHandler);
    /**
     * Handle a received message
     */
    processMessage(path: string, ...args: any[]): Promise<RouteReturnType>;
    /**
     * Add a route to the router
     */
    addRegex(regexp: RegExp, handler: RouteHandler): void;
    /**
     * Add a route to the router, using the express style path syntax
     */
    addPath(path: string, handler: PathRouteHandler): void;
}
export {};
