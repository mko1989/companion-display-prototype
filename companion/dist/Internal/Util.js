import { oldBankIndexToXY } from '@companion-app/shared/ControlId.js';
import LogController from '../Log/Controller.js';
/**
 *
 */
export function ParseInternalControlReference(logger, parser, pressLocation, options, useVariableFields) {
    const sanitisePageNumber = (pageNumber) => {
        return pageNumber == 0 ? (pressLocation?.pageNumber ?? null) : pageNumber;
    };
    const parseBankString = (pageNumber, str) => {
        // Legacy bank id
        const bankIndex = Number(str.trim());
        const xy = oldBankIndexToXY(bankIndex);
        if (xy) {
            return {
                pageNumber: pageNumber,
                column: xy[0],
                row: xy[1],
            };
        }
        else if (bankIndex === 0 && pressLocation) {
            return {
                pageNumber: pageNumber,
                column: pressLocation.column,
                row: pressLocation.row,
            };
        }
        else {
            return null;
        }
    };
    const parseLocationString = (str) => {
        if (!str)
            return null;
        const parts = str.split('/'); // TODO - more chars
        // TODO - this is horrible, and needs reworking to be simpler
        if (parts.length === 1 && parts[0].startsWith('bank')) {
            return pressLocation ? parseBankString(pressLocation.pageNumber, parts[0].slice(4)) : null;
        }
        else if (parts.length === 2) {
            if (parts[1].startsWith('bank')) {
                const safePageNumber = sanitisePageNumber(Number(parts[0]));
                if (safePageNumber === null)
                    return null;
                return parseBankString(safePageNumber, parts[1].slice(4));
            }
            else {
                return pressLocation
                    ? {
                        pageNumber: pressLocation.pageNumber,
                        column: Number(parts[1]),
                        row: Number(parts[0]),
                    }
                    : null;
            }
        }
        else if (parts.length === 3) {
            const safePageNumber = sanitisePageNumber(Number(parts[0]));
            if (safePageNumber === null)
                return null;
            return {
                pageNumber: safePageNumber,
                column: Number(parts[2]),
                row: Number(parts[1]),
            };
        }
        else {
            return null;
        }
    };
    let location = null;
    let referencedVariables = new Set();
    let locationTarget = options.location_target;
    if (locationTarget?.startsWith('this:'))
        locationTarget = 'this';
    switch (locationTarget) {
        case 'this':
            location = pressLocation
                ? {
                    pageNumber: pressLocation.pageNumber,
                    column: pressLocation.column,
                    row: pressLocation.row,
                }
                : null;
            break;
        case 'text':
            if (useVariableFields) {
                const result = parser.parseVariables(options.location_text);
                location = parseLocationString(result.text);
                referencedVariables = result.variableIds;
            }
            else {
                location = parseLocationString(options.location_text);
            }
            break;
        case 'expression':
            if (useVariableFields) {
                const result = parser.executeExpression(options.location_expression, 'string');
                if (result.ok) {
                    location = parseLocationString(String(result.value));
                }
                else {
                    logger.warn(`${result.error}, in expression: "${options.location_expression}"`);
                }
                referencedVariables = result.variableIds;
            }
            break;
    }
    return { location, referencedVariables };
}
export const CHOICES_DYNAMIC_LOCATION = [
    {
        type: 'dropdown',
        label: 'Target',
        id: 'location_target',
        default: 'this',
        choices: [
            { id: 'this', label: 'This button' },
            { id: 'text', label: 'From text' },
            { id: 'expression', label: 'From expression' },
        ],
    },
    {
        type: 'textinput',
        label: 'Location (text with variables)',
        tooltip: 'eg 1/0/0 or $(this:page)/$(this:row)/$(this:column)',
        id: 'location_text',
        default: '$(this:page)/$(this:row)/$(this:column)',
        isVisibleUi: {
            type: 'expression',
            fn: '$(options:location_target) == "text"',
        },
        useVariables: {
            local: true,
        },
    },
    {
        type: 'textinput',
        label: 'Location (expression)',
        tooltip: 'eg `1/0/0` or `${$(this:page) + 1}/${$(this:row)}/${$(this:column)}`',
        id: 'location_expression',
        default: `concat($(this:page), '/', $(this:row), '/', $(this:column))`,
        isVisibleUi: {
            type: 'expression',
            fn: '$(options:location_target) == "expression"',
        },
        useVariables: {
            local: true,
        },
        isExpression: true,
    },
];
export class InternalModuleUtils {
    #logger = LogController.createLogger('Internal/InternalModuleUtils');
    #controlsController;
    constructor(controlsController) {
        this.#controlsController = controlsController;
    }
    /**
     * Parse and execute an expression in a string
     * @param str - String containing the expression to parse
     * @param extras
     * @param requiredType - Fail if the result is not of specified type
     * @param injectedVariableValues - Inject some variable values
     * @returns result of the expression
     */
    executeExpressionForInternalActionOrFeedback(str, extras, requiredType
    // injectedVariableValues?: CompanionVariableValues
    ) {
        const injectedVariableValuesComplete = {
            ...('id' in extras ? {} : this.#getInjectedVariablesForLocation(extras)),
            // ...injectedVariableValues,
        };
        const parser = this.#controlsController.createVariablesAndExpressionParser(extras.controlId, injectedVariableValuesComplete);
        return parser.executeExpression(String(str), requiredType);
    }
    /**
     * Parse the variables in a string
     * @param str - String to parse variables in
     * @param extras
     * @param injectedVariableValues - Inject some variable values
     * @returns with variables replaced with values
     */
    parseVariablesForInternalActionOrFeedback(str, extras
    // injectedVariableValues?: VariablesCache
    ) {
        const injectedVariableValuesComplete = {
            ...('id' in extras ? {} : this.#getInjectedVariablesForLocation(extras)),
            // ...injectedVariableValues,
        };
        const parser = this.#controlsController.createVariablesAndExpressionParser(extras.controlId, injectedVariableValuesComplete);
        return parser.parseVariables(str);
    }
    /**
     *
     */
    parseInternalControlReferenceForActionOrFeedback(extras, options, useVariableFields) {
        const injectedVariableValuesComplete = {
            ...('id' in extras ? {} : this.#getInjectedVariablesForLocation(extras)),
            // ...injectedVariableValues,
        };
        const parser = this.#controlsController.createVariablesAndExpressionParser(extras.controlId, injectedVariableValuesComplete);
        return ParseInternalControlReference(this.#logger, parser, extras.location, options, useVariableFields);
    }
    /**
     * Variables to inject based on an internal action
     */
    #getInjectedVariablesForLocation(extras) {
        return {
            // Doesn't need to be reactive, it's only for an action
            '$(this:surface_id)': extras.surfaceId,
        };
    }
}
//# sourceMappingURL=Util.js.map