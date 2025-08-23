/**
 * Make a label 'safe' according to the valid regex
 * @param label Label to check
 * @returns 'safe' version of the label
 */
export function makeLabelSafe(label) {
    return label.trim().replace(/[^\w-]/gi, '_');
}
/**
 * Check if a label is valid
 * @param label Label to check
 */
export function isLabelValid(label) {
    if (!label || typeof label !== 'string')
        return false;
    // Check a few reserved words
    if (label.toLowerCase() === 'internal' ||
        label.toLowerCase() === 'this' ||
        label.toLowerCase() === 'local' ||
        label.toLowerCase() === 'companion' ||
        label.toLowerCase() === 'image' ||
        label.toLowerCase() === 'custom')
        return false;
    const safeLabel = makeLabelSafe(label);
    return safeLabel === label;
}
export function isEmulatorIdValid(id) {
    if (!id || typeof id !== 'string')
        return false;
    const safeId = makeLabelSafe(id);
    return safeId === id;
}
export function isSurfaceGroupIdValid(id) {
    if (!id || typeof id !== 'string')
        return false;
    const safeId = makeLabelSafe(id);
    return safeId === id;
}
//# sourceMappingURL=Label.js.map