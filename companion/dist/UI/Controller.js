import { UIExpress } from './Express.js';
import { UIHandler } from './Handler.js';
import { UIServer } from './Server.js';
import { UIUpdate } from './Update.js';
export class UIController {
    express;
    server;
    io;
    update;
    constructor(appInfo, internalApiRouter) {
        this.express = new UIExpress(internalApiRouter);
        this.server = new UIServer(this.express.app);
        this.io = new UIHandler(appInfo, this.server);
        this.update = new UIUpdate(appInfo);
    }
    close() {
        this.io.close();
    }
}
//# sourceMappingURL=Controller.js.map