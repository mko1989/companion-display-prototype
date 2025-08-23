import { type SomeSocketEntityLocation } from '@companion-app/shared/Model/EntityModel.js';
import type { TriggerModel } from '@companion-app/shared/Model/TriggerModel.js';
import { ControlEntityList } from './EntityList.js';
import { ControlEntityListPoolBase, ControlEntityListPoolProps } from './EntityListPoolBase.js';
import type { ControlEntityInstance } from './EntityInstance.js';
export declare class ControlEntityListPoolTrigger extends ControlEntityListPoolBase {
    #private;
    constructor(props: ControlEntityListPoolProps);
    loadStorage(storage: TriggerModel, skipSubscribe: boolean, isImport: boolean): void;
    /**
     * Get the value from all feedbacks as a single boolean
     */
    checkConditionValue(): boolean;
    /**
     * Get direct the feedback instances
     */
    getFeedbackEntities(): ControlEntityInstance[];
    getLocalVariableEntities(): ControlEntityInstance[];
    /**
     * Get direct the action instances
     */
    getActionEntities(): ControlEntityInstance[];
    protected getEntityList(listId: SomeSocketEntityLocation): ControlEntityList | undefined;
    protected getAllEntityLists(): ControlEntityList[];
    /**
     * Update the feedbacks on the button with new values
     * @param connectionId The instance the feedbacks are for
     * @param newValues The new feedback values
     */
    updateFeedbackValues(connectionId: string, newValues: Record<string, any>): void;
}
