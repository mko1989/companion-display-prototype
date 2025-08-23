import { assertNever } from './Util.js';
/**
 * Present a location as a string
 */
export function formatLocation(location) {
    return `${location.pageNumber ?? '?'}/${location.row ?? '?'}/${location.column ?? '?'}`;
}
/**
 * Convert old bank index to xy
 */
export function oldBankIndexToXY(bank) {
    bank = Number(bank);
    if (isNaN(bank) || bank <= 0 || bank > 32)
        return null;
    bank -= 1;
    const perRow = 8;
    const x = bank % perRow;
    const y = Math.floor(bank / perRow);
    return [x, y];
}
/**

/**
 * Combine xy values into old bank index
 */
export function xyToOldBankIndex(x, y) {
    const perRow = 8;
    if (x < 0 || y < 0 || x >= perRow || y >= 4)
        return null;
    return y * perRow + x + 1;
}
/**
 * Create full bank control id
 */
export function CreateBankControlId(id) {
    return `bank:${id}`;
}
/**
 * Create full trigger control id
 */
export function CreateTriggerControlId(triggerId) {
    return `trigger:${triggerId}`;
}
/**
 * Create preset control id
 */
export function CreatePresetControlId(connectionId, presetId) {
    return `preset:${connectionId}:${presetId}`;
}
/**
 * Parse a controlId
 */
export function ParseControlId(controlId) {
    if (typeof controlId === 'string') {
        const matchBank = controlId.match(/^bank:(.*)$/);
        if (matchBank) {
            return {
                type: 'bank',
                control: matchBank[1],
            };
        }
        const matchTrigger = controlId.match(/^trigger:(.*)$/);
        if (matchTrigger) {
            return {
                type: 'trigger',
                trigger: matchTrigger[1],
            };
        }
        const matchPreset = controlId.match(/^preset:(.*?):(.*)$/);
        if (matchPreset) {
            return {
                type: 'preset',
                connectionId: matchPreset[1],
                presetId: matchPreset[2],
            };
        }
    }
    return undefined;
}
export function validateActionSetId(setId) {
    if (typeof setId === 'string') {
        switch (setId) {
            case 'down':
            case 'up':
            case 'rotate_left':
            case 'rotate_right':
                return setId;
            default:
                assertNever(setId);
                break;
        }
        // In case its a number as a string
        const setNumber = Number(setId);
        if (!isNaN(setNumber))
            return setNumber;
        return undefined;
    }
    else if (typeof setId === 'number') {
        return setId;
    }
    else {
        return undefined;
    }
}
//# sourceMappingURL=ControlId.js.map