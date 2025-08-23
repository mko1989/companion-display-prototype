import semver from 'semver';
const range1_2_0OrLater = new semver.Range('>=1.2.0-0', { includePrerelease: true });
const range1_12_0OrLater = new semver.Range('>=1.12.0-0', { includePrerelease: true });
const range1_13_0OrLater = new semver.Range('>=1.13.0-2', { includePrerelease: true });
export function doesModuleExpectLabelUpdates(apiVersion) {
    return range1_2_0OrLater.test(apiVersion);
}
export function doesModuleSupportPermissionsModel(apiVersion) {
    return range1_12_0OrLater.test(apiVersion);
}
export function doesModuleUseSeparateUpgradeMethod(apiVersion) {
    return range1_13_0OrLater.test(apiVersion);
}
//# sourceMappingURL=ApiVersions.js.map