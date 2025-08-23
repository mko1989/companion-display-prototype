export type ExecuteExpressionResult = ExecuteExpressionResultOk | ExecuteExpressionResultError;
export interface ExecuteExpressionResultOk {
    ok: true;
    value: boolean | number | string | undefined;
    variableIds: ReadonlySet<string>;
}
export interface ExecuteExpressionResultError {
    ok: false;
    error: string;
    variableIds: ReadonlySet<string>;
}
export type ExpressionStreamResult = ExpressionStreamResultOk | ExpressionStreamResultError;
export interface ExpressionStreamResultOk {
    ok: true;
    value: boolean | number | string | undefined;
}
export interface ExpressionStreamResultError {
    ok: false;
    error: string;
}
export interface ParseVariablesResult {
    text: string;
    variableIds: ReadonlySet<string>;
}
//# sourceMappingURL=ExpressionResult.d.ts.map