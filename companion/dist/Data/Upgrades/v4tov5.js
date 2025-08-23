import { DataLegacyCloudDatabase } from '../Legacy/CloudDatabase.js';
/**
 * do the database upgrades to convert from the v4 to the v5 format
 */
function convertDatabaseToV5(db, _logger) {
    if (db.store) {
        const batchInsert = function (table, heap) {
            if (heap) {
                const controlsTable = db.getTableView(table);
                for (const [key, value] of Object.entries(heap)) {
                    controlsTable.set(key, value);
                }
            }
        };
        const mainTable = db.defaultTableView;
        // Move controls to their new table
        const controls = mainTable.get('controls');
        batchInsert('controls', controls);
        mainTable.delete('controls');
        // Migrate the legacy cloud DB to its new table
        try {
            const clouddb = new DataLegacyCloudDatabase(db.cfgDir);
            const cloud = clouddb.getAll();
            batchInsert('cloud', cloud);
        }
        catch (_e) {
            // Ignore errors here, as the cloud DB may not exist
        }
        // Move surface-groups to match others
        const surfaces = mainTable.get('surface-groups') ?? {};
        mainTable.set('surface_groups', surfaces);
        mainTable.delete('surface-groups');
        mainTable.set('page_config_version', 5);
    }
}
function convertImportToV5(obj) {
    return obj;
}
export default {
    upgradeStartup: convertDatabaseToV5,
    upgradeImport: convertImportToV5,
};
//# sourceMappingURL=v4tov5.js.map