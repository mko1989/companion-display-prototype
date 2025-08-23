import type { CompanionVariableValue } from '@companion-module/base';
import type { SomeExpressionNode } from './ExpressionParse.js';
export declare function ResolveExpression(node: SomeExpressionNode, getVariableValue: (name: string) => CompanionVariableValue | undefined, functions?: Record<string, (...args: any[]) => any>): CompanionVariableValue | undefined;
//# sourceMappingURL=ExpressionResolve.d.ts.map