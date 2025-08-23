import { TrySplitVariableId } from '../Util.js';
import { VisitorReferencesBase } from './VisitorReferencesBase.js';
export class VisitorReferencesCollector extends VisitorReferencesBase {
    constructor(internalModule, foundConnectionIds, foundConnectionLabels, foundVariables) {
        super(internalModule, new VisitorReferencesCollectorVisitor(foundConnectionIds, foundConnectionLabels, foundVariables));
    }
}
/**
 * Visit property on actions and feedbacks, and collect any references used
 */
export class VisitorReferencesCollectorVisitor {
    /**
     * Referenced connection labels
     */
    connectionLabels;
    /**
     * Referenced connection ids
     */
    connectionIds;
    /**
     * Referenced variables
     */
    variables;
    constructor(foundConnectionIds, foundConnectionLabels, foundVariables) {
        this.connectionLabels = foundConnectionLabels || new Set();
        this.connectionIds = foundConnectionIds || new Set();
        this.variables = foundVariables || new Set();
    }
    /**
     * Visit a connection id property
     */
    visitConnectionId(obj, propName, _feedbackId) {
        this.connectionIds.add(obj[propName]);
    }
    /**
     * Visit a connection id array property
     */
    visitConnectionIdArray(obj, propName, _feedbackId) {
        for (const id of obj[propName]) {
            this.connectionIds.add(id);
        }
    }
    /**
     * Visit a property containing variables
     */
    visitString(obj, propName) {
        const rawStr = obj[propName];
        if (typeof rawStr !== 'string')
            return;
        // Everybody stand back. I know regular expressions. - xckd #208 /ck/kc/
        const reg = /\$\(([^:$)]+):([^$)]+)\)/g;
        const matches = rawStr.matchAll(reg);
        for (const match of matches) {
            this.connectionLabels.add(match[1]);
            this.variables.add(`${match[1]}:${match[2]}`); // Store full variable reference
        }
    }
    /**
     * Visit a variable name property
     */
    visitVariableName(obj, propName) {
        const label = TrySplitVariableId(obj[propName]);
        if (label) {
            this.connectionLabels.add(label[0]);
            this.variables.add(obj[propName]);
        }
    }
}
//# sourceMappingURL=ReferencesCollector.js.map