import type { InternalController } from '../../Internal/Controller.js';
import { VisitorReferencesBase } from './VisitorReferencesBase.js';
export declare class VisitorReferencesCollector extends VisitorReferencesBase<VisitorReferencesCollectorVisitor> {
    constructor(internalModule: InternalController, foundConnectionIds: Set<string> | undefined, foundConnectionLabels: Set<string> | undefined, foundVariables: Set<string> | undefined);
}
/**
 * Visit property on actions and feedbacks, and collect any references used
 */
export declare class VisitorReferencesCollectorVisitor {
    /**
     * Referenced connection labels
     */
    readonly connectionLabels: Set<string>;
    /**
     * Referenced connection ids
     */
    readonly connectionIds: Set<string>;
    /**
     * Referenced variables
     */
    readonly variables: Set<string>;
    constructor(foundConnectionIds: Set<string> | undefined, foundConnectionLabels: Set<string> | undefined, foundVariables: Set<string> | undefined);
    /**
     * Visit a connection id property
     */
    visitConnectionId(obj: Record<string, any>, propName: string, _feedbackId?: string): void;
    /**
     * Visit a connection id array property
     */
    visitConnectionIdArray(obj: Record<string, any>, propName: string, _feedbackId?: string): void;
    /**
     * Visit a property containing variables
     */
    visitString(obj: Record<string, any>, propName: string): void;
    /**
     * Visit a variable name property
     */
    visitVariableName(obj: Record<string, any>, propName: string): void;
}
