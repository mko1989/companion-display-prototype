import { nanoid } from 'nanoid';
import { cloneDeep } from 'lodash-es';
/**
 * do the database upgrades to convert from the v4 to the v5 format
 */
function convertDatabaseToV6(db, _logger) {
    if (!db.store)
        return;
    const controlsTable = db.getTableView('controls');
    for (const [controlId, control] of Object.entries(controlsTable.all())) {
        // Note - this doesn't need to consider 'children', as they are not used in the v5 format
        const relativeDelay = control?.options?.relativeDelay;
        if (relativeDelay !== undefined)
            delete control.options.relativeDelay;
        // Button controls
        for (const step of Object.values(control.steps || {})) {
            for (const [setId, set] of Object.entries(step.action_sets || {})) {
                step.action_sets[setId] = convertActionsDelay(set, relativeDelay);
            }
        }
        // Triggers
        for (const [setId, set] of Object.entries(control.action_sets || {})) {
            control.action_sets[setId] = convertActionsDelay(set, relativeDelay);
        }
        controlsTable.set(controlId, control);
    }
}
function convertImportToV6(obj) {
    if (obj.type == 'full') {
        const newObj = {
            companionBuild: undefined,
            ...cloneDeep(obj),
            version: 6,
        };
        if (newObj.pages) {
            for (const page of Object.values(newObj.pages)) {
                convertPageActionsDelays(page);
            }
        }
        if (newObj.triggers) {
            newObj.triggers = convertTriggersDelays(newObj.triggers);
        }
        return newObj;
    }
    else if (obj.type == 'page') {
        const newObj = {
            connectionCollections: undefined,
            companionBuild: undefined,
            ...cloneDeep(obj),
            version: 6,
        };
        convertPageActionsDelays(newObj.page);
        return newObj;
    }
    else if (obj.type == 'trigger_list') {
        const newObj = {
            connectionCollections: undefined,
            triggerCollections: undefined,
            companionBuild: undefined,
            ...cloneDeep(obj),
            version: 6,
        };
        newObj.triggers = convertTriggersDelays(newObj.triggers);
        return newObj;
    }
    else {
        // No change
        return obj;
    }
}
function convertPageActionsDelays(page) {
    for (const row of Object.values(page.controls)) {
        if (!row)
            continue;
        for (const control of Object.values(row)) {
            if (!control?.steps)
                continue;
            for (const step of Object.values(control.steps)) {
                if (!step?.action_sets)
                    continue;
                for (const [setId, set] of Object.entries(step.action_sets)) {
                    if (!set)
                        continue;
                    step.action_sets[setId] = convertActionsDelay(set, control.options?.relativeDelay);
                }
            }
            if (control.options) {
                delete control.options.relativeDelay;
            }
        }
    }
    return page;
}
function convertTriggersDelays(triggers) {
    for (const trigger of Object.values(triggers)) {
        for (const [id, action_set] of Object.entries(trigger.action_sets)) {
            trigger.action_sets[id] = convertActionsDelay(action_set, trigger.options?.relativeDelay);
        }
        if (trigger.options) {
            delete trigger.options?.relativeDelay;
        }
    }
    return triggers;
}
function convertActionsDelay(actions, relativeDelays) {
    if (relativeDelays) {
        const newActions = [];
        for (const action of actions) {
            const delay = Number(action.delay);
            delete action.delay;
            // Add the wait action
            if (!isNaN(delay) && delay > 0) {
                newActions.push(createWaitAction(delay));
            }
            newActions.push(action);
        }
        return newActions;
    }
    else {
        let currentDelay = 0;
        let currentDelayGroupChildren = [];
        const delayGroups = [wrapActionsInGroup(currentDelayGroupChildren)];
        for (const action of actions) {
            const delay = Number(action.delay);
            delete action.delay;
            if (!isNaN(delay) && delay >= 0 && delay !== currentDelay) {
                // action has different delay to the last one
                if (delay > currentDelay) {
                    // delay is greater than the last one, translate it to a relative delay
                    currentDelayGroupChildren.push(createWaitAction(delay - currentDelay));
                }
                else {
                    // delay is less than the last one, preserve the weird order
                    currentDelayGroupChildren = [];
                    if (delay > 0)
                        currentDelayGroupChildren.push(createWaitAction(delay));
                    delayGroups.push(wrapActionsInGroup(currentDelayGroupChildren));
                }
                currentDelay = delay;
            }
            currentDelayGroupChildren.push(action);
        }
        if (delayGroups.length > 1) {
            // Weird delay ordering was found, preserve it
            return delayGroups;
        }
        else {
            // Order was incrementing, don't add the extra group layer
            return currentDelayGroupChildren;
        }
    }
}
function wrapActionsInGroup(actions) {
    return {
        id: nanoid(),
        instance: 'internal',
        action: 'action_group',
        options: {
            execution_mode: 'concurrent',
        },
        children: {
            default: actions,
        },
    };
}
function createWaitAction(delay) {
    return {
        id: nanoid(),
        instance: 'internal',
        action: 'wait',
        options: {
            time: delay,
        },
    };
}
export default {
    upgradeStartup: convertDatabaseToV6,
    upgradeImport: convertImportToV6,
};
//# sourceMappingURL=v5tov6.js.map