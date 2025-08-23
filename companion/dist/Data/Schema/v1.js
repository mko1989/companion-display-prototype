export function createTables(store, defaultTable, logger) {
    if (store) {
        try {
            const create = store.prepare(`CREATE TABLE IF NOT EXISTS ${defaultTable} (id STRING UNIQUE, value STRING);`);
            create.run();
        }
        catch (_e) {
            logger.warn(`Error creating table ${defaultTable}`);
        }
    }
}
//# sourceMappingURL=v1.js.map