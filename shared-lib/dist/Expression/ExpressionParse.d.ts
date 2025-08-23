import jsep from 'jsep';
import { ObjectExpression } from '@jsep-plugin/object';
import { TemplateLiteral } from '@jsep-plugin/template';
import { CompanionVariableExpression } from './Plugins/CompanionVariables.js';
import { AssignmentExpression, UpdateExpression } from './Plugins/Assignment.js';
/**
 * Parse an expression into executable nodes
 */
export declare function ParseExpression(expression: string): SomeExpressionNode;
/**
 * Find all the referenced variables in an expression
 */
export declare function FindAllReferencedVariables(node: jsep.Expression): string[];
export interface ReturnExpression extends jsep.Expression {
    type: 'ReturnStatement';
    argument: jsep.Expression;
}
export type SomeExpressionNode = jsep.CoreExpression | ObjectExpression | TemplateLiteral | UpdateExpression | AssignmentExpression | CompanionVariableExpression | ReturnExpression;
//# sourceMappingURL=ExpressionParse.d.ts.map