export function createTables(store, defaultTable, logger) {
    if (store) {
        try {
            store.prepare(`CREATE TABLE IF NOT EXISTS ${defaultTable} (id STRING UNIQUE, value STRING);`).run();
            store.prepare(`CREATE TABLE IF NOT EXISTS controls (id STRING UNIQUE, value STRING);`).run();
            store.prepare(`CREATE TABLE IF NOT EXISTS cloud (id STRING UNIQUE, value STRING);`).run();
            store.prepare(`CREATE TABLE IF NOT EXISTS custom_variables (id STRING UNIQUE, value STRING);`).run();
            store.prepare(`CREATE TABLE IF NOT EXISTS connections (id STRING UNIQUE, value STRING);`).run();
            store.prepare(`CREATE TABLE IF NOT EXISTS pages (id STRING UNIQUE, value STRING);`).run();
            store.prepare(`CREATE TABLE IF NOT EXISTS surfaces (id STRING UNIQUE, value STRING);`).run();
            store.prepare(`CREATE TABLE IF NOT EXISTS surface_groups (id STRING UNIQUE, value STRING);`).run();
            store.prepare(`CREATE TABLE IF NOT EXISTS surfaces_remote (id STRING UNIQUE, value STRING);`).run();
            // Display feature tables
            store.prepare(`CREATE TABLE IF NOT EXISTS displays (id STRING UNIQUE, value STRING);`).run();
            store.prepare(`CREATE TABLE IF NOT EXISTS display_widgets (id STRING UNIQUE, value STRING);`).run();
        }
        catch (e) {
            logger.warn(`Error creating tables`, e);
        }
    }
}
//# sourceMappingURL=v8.js.map