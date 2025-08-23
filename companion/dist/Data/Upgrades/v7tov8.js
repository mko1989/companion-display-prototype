/**
 * do the database upgrades to convert from the v6 to the v7 format
 */
function convertDatabaseToV8(db, _logger) {
    if (!db.store)
        return;
    convertRowToTable(db, 'custom_variables', 'custom_variables');
    convertRowToTable(db, 'connections', 'instance');
    convertRowToTable(db, 'pages', 'page');
    convertRowToTable(db, 'surfaces', 'deviceconfig');
    convertRowToTable(db, 'surface_groups', 'surface_groups');
    convertRowToTable(db, 'surfaces_remote', 'outbound_surfaces');
}
function convertRowToTable(db, tableName, oldKey) {
    // Create table
    const tableView = db.getTableView(tableName);
    const mainTable = db.defaultTableView;
    const oldValues = mainTable.get(oldKey);
    if (oldValues) {
        for (const [id, data] of Object.entries(oldValues)) {
            tableView.set(id, data);
        }
    }
    mainTable.delete(oldKey);
}
function convertImportToV8(obj) {
    if (obj.type == 'page') {
        return {
            connectionCollections: undefined,
            companionBuild: undefined,
            ...obj,
            version: 8,
        };
    }
    else {
        return {
            triggerCollections: undefined,
            connectionCollections: undefined,
            companionBuild: undefined,
            ...obj,
            version: 8,
        };
    }
}
export default {
    upgradeStartup: convertDatabaseToV8,
    upgradeImport: convertImportToV8,
};
//# sourceMappingURL=v7tov8.js.map