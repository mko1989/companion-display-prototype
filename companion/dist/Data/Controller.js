import { DataCache } from './Cache.js';
import { DataUserConfig } from './UserConfig.js';
export class DataController {
    cache;
    userconfig;
    constructor(appInfo, db) {
        this.cache = new DataCache(appInfo.configDir);
        this.userconfig = new DataUserConfig(db);
    }
}
//# sourceMappingURL=Controller.js.map