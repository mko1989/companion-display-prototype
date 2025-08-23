import type { ExecuteExpressionResult } from '@companion-app/shared/Expression/ExpressionResult.js';
import type { CompanionVariableValue } from '@companion-module/base';
import type { ReadonlyDeep } from 'type-fest';
export declare const VARIABLE_UNKNOWN_VALUE = "$NA";
export type VariableValueData = Record<string, Record<string, CompanionVariableValue | undefined> | undefined>;
export type VariablesCache = Map<string, CompanionVariableValue | undefined>;
export interface ParseVariablesResult {
    text: string;
    variableIds: Set<string>;
}
export declare function parseVariablesInString(string: CompanionVariableValue, rawVariableValues: VariableValueData, cachedVariableValues: VariableValueCache): ParseVariablesResult;
/**
 * Replace all the variables in a string, to reference a new label
 */
export declare function replaceAllVariables(string: string, newLabel: string): string;
/**
 * A view of a simple cache for variable values, allowing for lazy evaluation and writing back of lazily computed values
 */
export interface VariableValueCache {
    has(id: string): boolean;
    get(id: string): CompanionVariableValue | (() => CompanionVariableValue | undefined) | undefined;
    set(id: string, value: CompanionVariableValue | undefined): void;
}
/**
 * Parse and execute an expression in a string
 * @param str - String containing the expression to parse
 * @param rawVariableValues
 * @param requiredType - Fail if the result is not of specified type
 * @param cachedVariableValues - Inject some variable values
 */
export declare function executeExpression(str: string, rawVariableValues: ReadonlyDeep<VariableValueData>, requiredType: string | undefined, cachedVariableValues: VariableValueCache): ExecuteExpressionResult;
