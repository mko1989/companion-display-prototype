import type { InternalVisitor } from './Types.js';
import type { RunActionExtras } from '../Instance/Wrapper.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { VariablesController } from '../Variables/Controller.js';
import type { IPageStore } from '../Page/Store.js';
import { FeedbackEntityModel, SomeEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import type { ControlEntityInstance } from '../Controls/Entities/EntityInstance.js';
import type { InstanceController } from '../Instance/Controller.js';
import type { SurfaceController } from '../Surface/Controller.js';
import type { GraphicsController } from '../Graphics/Controller.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
export declare class InternalController {
    #private;
    constructor(controlsController: ControlsController, pageStore: IPageStore, instanceController: InstanceController, variablesController: VariablesController, surfaceController: SurfaceController, graphicsController: GraphicsController, userConfigController: DataUserConfig, requestExit: (fromInternal: boolean, restart: boolean) => void);
    /**
     * Trigger the first update after launch of each action and feedback
     */
    firstUpdate(): void;
    /**
     * Perform an upgrade for an entity
     * @param entity
     * @param controlId
     * @returns Updated entity if any changes were made
     */
    entityUpgrade(entity: SomeEntityModel, controlId: string): SomeEntityModel | undefined;
    entityUpdate(entity: SomeEntityModel, controlId: string): void;
    /**
     * A feedback has been deleted
     */
    entityDelete(entity: SomeEntityModel): void;
    /**
     * Visit any references in some inactive internal actions and feedbacks
     */
    visitReferences(visitor: InternalVisitor, rawEntities: SomeEntityModel[], entities: ControlEntityInstance[]): void;
    /**
     * Run a single internal action
     */
    executeAction(action: ControlEntityInstance, extras: RunActionExtras): Promise<void>;
    /**
     * Execute a logic feedback
     */
    executeLogicFeedback(feedback: FeedbackEntityModel, childValues: boolean[]): boolean;
    /**
     * Recheck all feedbacks of specified id
     */
    checkFeedbacksById(...ids: string[]): void;
    onVariablesChanged(changedVariablesSet: Set<string>, fromControlId: string | null): void;
    /**
     * The bind address has changed
     */
    updateBindIp(bindIp: string): void;
}
