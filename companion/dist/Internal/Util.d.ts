import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import type { VariablesAndExpressionParser } from '../Variables/VariablesAndExpressionParser.js';
import { InternalFeedbackInputField } from '@companion-app/shared/Model/Options.js';
import { type Logger } from '../Log/Controller.js';
import type { ParseVariablesResult } from '../Variables/Util.js';
import type { RunActionExtras } from '../Instance/Wrapper.js';
import type { FeedbackEntityModelExt } from './Types.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { ExecuteExpressionResult } from '@companion-app/shared/Expression/ExpressionResult.js';
/**
 *
 */
export declare function ParseInternalControlReference(logger: Logger, parser: VariablesAndExpressionParser, pressLocation: ControlLocation | undefined, options: Record<string, any>, useVariableFields: boolean): {
    location: ControlLocation | null;
    referencedVariables: ReadonlySet<string>;
};
export declare const CHOICES_DYNAMIC_LOCATION: InternalFeedbackInputField[];
export declare class InternalModuleUtils {
    #private;
    constructor(controlsController: ControlsController);
    /**
     * Parse and execute an expression in a string
     * @param str - String containing the expression to parse
     * @param extras
     * @param requiredType - Fail if the result is not of specified type
     * @param injectedVariableValues - Inject some variable values
     * @returns result of the expression
     */
    executeExpressionForInternalActionOrFeedback(str: string, extras: RunActionExtras | FeedbackEntityModelExt, requiredType?: string): ExecuteExpressionResult;
    /**
     * Parse the variables in a string
     * @param str - String to parse variables in
     * @param extras
     * @param injectedVariableValues - Inject some variable values
     * @returns with variables replaced with values
     */
    parseVariablesForInternalActionOrFeedback(str: string, extras: RunActionExtras | FeedbackEntityModelExt): ParseVariablesResult;
    /**
     *
     */
    parseInternalControlReferenceForActionOrFeedback(extras: RunActionExtras | FeedbackEntityModelExt, options: Record<string, any>, useVariableFields: boolean): {
        location: ControlLocation | null;
        referencedVariables: ReadonlySet<string>;
    };
}
