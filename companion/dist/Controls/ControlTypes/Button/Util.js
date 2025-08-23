export function parseVariablesInButtonStyle(logger, controlId, deps, entities, style) {
    if (style.text) {
        // Block out the button text
        const overrideVariableValues = {};
        const location = deps.pageStore.getLocationOfControlId(controlId);
        if (location) {
            // Ensure we don't enter into an infinite loop
            overrideVariableValues[`$(internal:b_text_${location.pageNumber}_${location.row}_${location.column})`] = '$RE';
        }
        // Setup the parser
        const parser = deps.variables.values.createVariablesAndExpressionParser(location, entities.getLocalVariableEntities(), overrideVariableValues);
        if (style.textExpression) {
            const parseResult = parser.executeExpression(style.text, undefined);
            if (parseResult.ok) {
                style.text = parseResult.value + '';
            }
            else {
                logger.error(`Expression parse error: ${parseResult.error}`);
                style.text = 'ERR';
            }
            return parseResult.variableIds.size > 0 ? parseResult.variableIds : null;
        }
        else {
            const parseResult = parser.parseVariables(style.text);
            style.text = parseResult.text;
            return parseResult.variableIds.size > 0 ? parseResult.variableIds : null;
        }
    }
    return null;
}
//# sourceMappingURL=Util.js.map