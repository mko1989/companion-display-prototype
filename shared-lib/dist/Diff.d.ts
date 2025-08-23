import type { ObjectsDiff } from './Model/Common.js';
/**
 * Diff a structure of objects, generating a json-patch for each inner object individually
 */
export declare function diffObjects<T>(oldObjects: Record<string, T | undefined>, newObjects: Record<string, T | undefined>): ObjectsDiff<T> | undefined;
//# sourceMappingURL=Diff.d.ts.map