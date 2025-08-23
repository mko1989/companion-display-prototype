import { visitEventOptions } from '../EventDefinitions.js';
import { visitEntityModel } from './EntityInstanceVisitor.js';
export class VisitorReferencesBase {
    internalModule;
    visitor;
    constructor(internalModule, visitor) {
        this.internalModule = internalModule;
        this.visitor = visitor;
    }
    visitButtonDrawStlye(style) {
        this.visitor.visitString(style, 'text');
        return this;
    }
    visitEntities(entities, rawEntities) {
        const flatRawEntities = [];
        const pluckRawEntities = (entities) => {
            for (const entity of entities) {
                flatRawEntities.push(entity);
                if (entity.connectionId === 'internal' && entity.children) {
                    for (const children of Object.values(entity.children)) {
                        if (children)
                            pluckRawEntities(children);
                    }
                }
            }
        };
        pluckRawEntities(rawEntities);
        // Apply any updates to the internal actions/feedbacks
        this.internalModule.visitReferences(this.visitor, flatRawEntities, entities);
        for (const entity of flatRawEntities) {
            visitEntityModel(this.visitor, entity);
        }
        for (const entity of entities) {
            entity.visitReferences(this.visitor);
        }
        return this;
    }
    visitEvents(events) {
        // Fixup any references in event options
        for (const event of events) {
            visitEventOptions(this.visitor, event);
        }
        return this;
    }
}
//# sourceMappingURL=VisitorReferencesBase.js.map