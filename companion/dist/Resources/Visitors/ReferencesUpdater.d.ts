import type { InternalController } from '../../Internal/Controller.js';
import { VisitorReferencesBase } from './VisitorReferencesBase.js';
export declare class VisitorReferencesUpdater extends VisitorReferencesBase<VisitorReferencesUpdaterVisitor> {
    constructor(internalModule: InternalController, connectionLabelsRemap: Record<string, string> | undefined, connectionIdRemap: Record<string, string> | undefined);
    recheckChangedFeedbacks(): this;
    hasChanges(): boolean;
}
/**
 * Visit property on actions and feedbacks, and update any references used
 */
export declare class VisitorReferencesUpdaterVisitor {
    #private;
    /**
     * connection label remapping
     */
    readonly connectionLabelsRemap: Record<string, string> | undefined;
    /**
     * connection id remapping
     */
    readonly connectionIdRemap: Record<string, string> | undefined;
    /**
     * Feedback ids that have been changed
     */
    readonly changedFeedbackIds: Set<string>;
    /**
     * Whether any changes have been made
     */
    changed: boolean;
    constructor(connectionLabelsRemap: Record<string, string> | undefined, connectionIdRemap: Record<string, string> | undefined);
    /**
     * Visit a connection id property
     */
    visitConnectionId(obj: Record<string, any>, propName: string | number, feedbackId?: string): void;
    /**
     * Visit a connection id array property
     */
    visitConnectionIdArray(obj: Record<string, any>, propName: string, feedbackId?: string): void;
    /**
     * Visit a property containing variables
     */
    visitString(obj: Record<string, any>, propName: string, feedbackId?: string): void;
    /**
     * Visit a variable name property
     */
    visitVariableName(obj: Record<string, any>, propName: string, feedbackId?: string): void;
}
