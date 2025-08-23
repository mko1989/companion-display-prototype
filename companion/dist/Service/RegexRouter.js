import { pathToRegexp } from 'path-to-regexp';
export class RegexRouter {
    #defaultHandler = undefined;
    #routes = [];
    constructor(defaultHandler) {
        this.#defaultHandler = defaultHandler;
    }
    /**
     * Handle a received message
     */
    async processMessage(path, ...args) {
        for (const route of this.#routes) {
            const match = route.regexp.exec(path);
            if (match) {
                return route.handler(match, ...args);
            }
        }
        if (this.#defaultHandler) {
            return this.#defaultHandler(path, ...args);
        }
        else {
            return undefined;
        }
    }
    /**
     * Add a route to the router
     */
    addRegex(regexp, handler) {
        if (!regexp || !handler)
            throw new Error('Invalid route parameters');
        this.#routes.push({ regexp, handler });
    }
    /**
     * Add a route to the router, using the express style path syntax
     */
    addPath(path, handler) {
        const { regexp, keys } = pathToRegexp(path);
        this.addRegex(regexp, async (match, ...args) => {
            const values = {};
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                values[key.name] = values[key.name] ?? match[i + 1];
            }
            return handler(values, ...args);
        });
    }
}
//# sourceMappingURL=RegexRouter.js.map