import type { InternalController } from '../../Internal/Controller.js';
import type { InternalVisitor } from '../../Internal/Types.js';
import type { ButtonStyleProperties } from '@companion-app/shared/Model/StyleModel.js';
import type { EventInstance } from '@companion-app/shared/Model/EventModel.js';
import type { SomeEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import type { ControlEntityInstance } from '../../Controls/Entities/EntityInstance.js';
export declare class VisitorReferencesBase<T extends InternalVisitor> {
    protected readonly internalModule: InternalController;
    protected readonly visitor: T;
    constructor(internalModule: InternalController, visitor: T);
    visitButtonDrawStlye(style: ButtonStyleProperties): this;
    visitEntities(entities: ControlEntityInstance[], rawEntities: SomeEntityModel[]): this;
    visitEvents(events: EventInstance[]): this;
}
