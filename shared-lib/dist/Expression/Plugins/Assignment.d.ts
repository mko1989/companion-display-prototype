import type jsep from 'jsep';
export interface UpdateExpression extends jsep.Expression {
    type: 'UpdateExpression';
    operator: '++' | '--';
    argument: jsep.Expression;
    prefix: boolean;
}
export interface AssignmentExpression extends jsep.Expression {
    type: 'AssignmentExpression';
    operator: '=' | '*=' | '**=' | '/=' | '%=' | '+=' | '-=' | '<<=' | '>>=' | '>>>=' | '&=' | '^=' | '|=';
    left: jsep.Expression;
    right: jsep.Expression;
}
/**
 * Forked from https://github.com/EricSmekens/jsep/blob/master/packages/assignment/src/index.js to fix an issue with --1 throwing an error
 */
export declare const AssignmentPlugin: jsep.IPlugin;
//# sourceMappingURL=Assignment.d.ts.map