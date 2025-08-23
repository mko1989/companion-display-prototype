import type { ButtonModelBase, NormalButtonOptions, NormalButtonSteps } from '@companion-app/shared/Model/ButtonModel.js';
import { SomeEntityModel, type SomeSocketEntityLocation } from '@companion-app/shared/Model/EntityModel.js';
import { ButtonStyleProperties, UnparsedButtonStyle } from '@companion-app/shared/Model/StyleModel.js';
import { ControlEntityList } from './EntityList.js';
import { ControlEntityListPoolBase, ControlEntityListPoolProps } from './EntityListPoolBase.js';
import type { ActionSetId, ActionStepOptions } from '@companion-app/shared/Model/ActionModel.js';
import type { ControlActionSetAndStepsManager } from './ControlActionSetAndStepsManager.js';
import type { ControlEntityInstance } from './EntityInstance.js';
import type { CompanionVariableValues } from '@companion-module/base';
import type { ExecuteExpressionResult } from '@companion-app/shared/Expression/ExpressionResult.js';
export declare class ControlEntityListPoolButton extends ControlEntityListPoolBase implements ControlActionSetAndStepsManager {
    #private;
    /**
     * The defaults options for a step
     */
    static DefaultStepOptions: ActionStepOptions;
    get currentStepId(): string;
    constructor(props: ControlEntityListPoolProps, sendRuntimePropsChange: () => void, executeExpressionInControl: (expression: string, requiredType?: string, injectedVariableValues?: CompanionVariableValues) => ExecuteExpressionResult);
    loadStorage(storage: ButtonModelBase, skipSubscribe: boolean, isImport: boolean): void;
    /**
     * Get direct the feedback instances
     */
    getFeedbackEntities(): SomeEntityModel[];
    /**
     * Get direct the local variable instances
     */
    getLocalVariableEntities(): ControlEntityInstance[];
    asNormalButtonSteps(): NormalButtonSteps;
    protected getEntityList(listId: SomeSocketEntityLocation): ControlEntityList | undefined;
    protected getAllEntityLists(): ControlEntityList[];
    /**
     * Get the unparsed style for the feedbacks
     * Note: Does not clone the style
     */
    getUnparsedFeedbackStyle(baseStyle: ButtonStyleProperties): UnparsedButtonStyle;
    getStepIds(): string[];
    actionSetAdd(stepId: string): boolean;
    actionSetRemove(stepId: string, setId: ActionSetId): boolean;
    actionSetRename(stepId: string, oldSetId: ActionSetId, newSetId: ActionSetId): boolean;
    actionSetRunWhileHeld(stepId: string, setId: ActionSetId, runWhileHeld: boolean): boolean;
    setupRotaryActionSets(ensureCreated: boolean, skipCommit?: boolean): void;
    /**
     * Get the index of the current (next to execute) step
     * @returns The index of current step
     */
    getActiveStepIndex(): number;
    /**
     * Propogate variable changes, and update the current step if the variables affect it
     */
    stepCheckExpressionOnVariablesChanged(changedVariables: Set<string>): void;
    /**
     * Update the step operation mode or expression upon button options change
     * @param options
     */
    stepExpressionUpdate(options: NormalButtonOptions): void;
    /**
     * Add a step to this control
     * @returns Id of new step
     */
    stepAdd(): string;
    /**
     * Progress through the action-sets
     * @param amount Number of steps to progress
     */
    stepAdvanceDelta(amount: number): boolean;
    /**
     * Duplicate a step on this control
     * @param stepId the id of the step to duplicate
     */
    stepDuplicate(stepId: string): boolean;
    /**
     * Set the current (next to execute) action-set by index
     * @param index The step index to make the next
     */
    stepMakeCurrent(index: number): boolean;
    /**
     * Remove an action-set from this control
     * @param stepId the id of the action-set
     */
    stepRemove(stepId: string): boolean;
    /**
     * Set the current (next to execute) action-set by id
     * @param stepId The step id to make the next
     */
    stepSelectCurrent(stepId: string): boolean;
    /**
     * Swap two action-sets
     * @param stepId1 One of the action-sets
     * @param stepId2 The other action-set
     */
    stepSwap(stepId1: string, stepId2: string): boolean;
    /**
     * Rename step
     * @param stepId the id of the action-set
     * @param newName the new name of the step
     */
    stepRename(stepId: string, newName: string): boolean;
    validateCurrentStepIdAndGetNextProgression(): [string | null, string | null];
    getActionsToExecuteForSet(setId: ActionSetId): ControlEntityInstance[];
    getStepActions(stepId: string): {
        sets: Map<ActionSetId, ControlEntityInstance[]>;
        options: Readonly<ActionStepOptions>;
    } | undefined;
    /**
     * Update the feedbacks on the button with new values
     * @param connectionId The instance the feedbacks are for
     * @param newValues The new feedback values
     */
    updateFeedbackValues(connectionId: string, newValues: Record<string, any>): void;
}
