import { cloneDeep } from 'lodash-es';
/**
 * do the database upgrades to convert from the v8 to the v9 format
 */
function convertDatabaseToV9(db, _logger) {
    if (!db.store)
        return;
    const controls = db.getTableView('controls');
    for (const [controlId, control] of Object.entries(controls.all())) {
        // Fixup control
        fixupControlEntities(control);
        controls.set(controlId, control);
    }
}
function convertImportToV9(obj) {
    if (obj.type == 'full') {
        const newObj = {
            companionBuild: undefined,
            ...cloneDeep(obj),
            version: 9,
        };
        if (newObj.pages) {
            for (const page of Object.values(newObj.pages)) {
                convertPageControls(page);
            }
        }
        return newObj;
    }
    else if (obj.type == 'page') {
        const newObj = {
            connectionCollections: undefined,
            companionBuild: undefined,
            ...cloneDeep(obj),
            version: 9,
        };
        convertPageControls(newObj.page);
        return newObj;
    }
    else if (obj.type == 'trigger_list') {
        const newObj = {
            triggerCollections: undefined,
            connectionCollections: undefined,
            companionBuild: undefined,
            ...cloneDeep(obj),
            version: 9,
        };
        return newObj;
    }
    else {
        // No change
        return obj;
    }
}
function fixupControlEntities(control) {
    if (control.type === 'button') {
        if (!control.options.stepProgression) {
            control.options.stepProgression = control.options.stepAutoProgress ? 'auto' : 'manual';
            delete control.options.stepAutoProgress;
        }
    }
    else if (control.type === 'trigger') {
        // Nothing to do
    }
    else {
        // Unknown control type!
    }
}
function convertPageControls(page) {
    for (const row of Object.values(page.controls)) {
        if (!row)
            continue;
        for (const control of Object.values(row)) {
            fixupControlEntities(control);
        }
    }
    return page;
}
export default {
    upgradeStartup: convertDatabaseToV9,
    upgradeImport: convertImportToV9,
};
//# sourceMappingURL=v8tov9.js.map