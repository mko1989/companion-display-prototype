import { type CompanionVariableValues } from '@companion-module/base';
import type { ReadonlyDeep } from 'type-fest';
import { VariableValueData, VariablesCache, ParseVariablesResult } from './Util.js';
import { type ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import type { ExecuteExpressionResult } from '@companion-app/shared/Expression/ExpressionResult.js';
/**
 * A class to parse and execute expressions with variables
 * This allows for preparing any injected/lazy variables before executing multiple expressions
 */
export declare class VariablesAndExpressionParser {
    #private;
    constructor(rawVariableValues: ReadonlyDeep<VariableValueData>, thisValues: VariablesCache, localValues: ControlEntityInstance[] | null, overrideVariableValues: CompanionVariableValues | null);
    /**
     * Parse and execute an expression in a string
     * @param str - String containing the expression to parse
     * @param requiredType - Fail if the result is not of specified type
     * @returns result of the expression
     */
    executeExpression(str: string, requiredType: string | undefined): ExecuteExpressionResult;
    /**
     * Parse the variables in a string
     * @param str - String to parse variables in
     * @returns with variables replaced with values
     */
    parseVariables(str: string): ParseVariablesResult;
}
