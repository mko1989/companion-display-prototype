import z from 'zod';
import { ActionSetId } from './ActionModel.js';
import type { ButtonStyleProperties } from './StyleModel.js';
export type SomeEntityModel = ActionEntityModel | FeedbackEntityModel;
export type SomeReplaceableEntityModel = Pick<ActionEntityModel, 'id' | 'type' | 'definitionId' | 'options' | 'upgradeIndex'> | Pick<FeedbackEntityModel, 'id' | 'type' | 'definitionId' | 'style' | 'options' | 'isInverted' | 'upgradeIndex'>;
export declare enum EntityModelType {
    Action = "action",
    Feedback = "feedback"
}
export declare enum FeedbackEntitySubType {
    Boolean = "boolean",
    Advanced = "advanced",
    Value = "value"
}
export declare function isValidFeedbackEntitySubType(value: FeedbackEntitySubType | string): value is FeedbackEntitySubType;
export interface ActionEntityModel extends EntityModelBase {
    readonly type: EntityModelType.Action;
}
export interface FeedbackEntityModel extends EntityModelBase {
    readonly type: EntityModelType.Feedback;
    /** Boolean feedbacks can be inverted */
    isInverted?: boolean;
    /** If in a list that produces local-variables, this entity value will be exposed under this name */
    variableName?: string;
    /** When in a list that supports advanced feedbacks, this style can be set */
    style?: Partial<ButtonStyleProperties>;
}
export interface EntityModelBase {
    readonly type: EntityModelType;
    id: string;
    definitionId: string;
    connectionId: string;
    headline?: string;
    options: Record<string, any>;
    disabled?: boolean;
    upgradeIndex: number | undefined;
    /**
     * Some internal entities can have children, one or more set of them
     */
    children?: Record<string, SomeEntityModel[] | undefined>;
}
export interface EntityOwner {
    parentId: string;
    childGroup: string;
}
export interface EntitySupportedChildGroupDefinition {
    type: EntityModelType;
    groupId: string;
    /** Display type of the entity (eg condition, feedback or action) */
    entityTypeLabel: string;
    label: string;
    hint?: string;
    /** Only valid for feedback entities */
    feedbackListType?: FeedbackEntitySubType.Boolean | FeedbackEntitySubType.Value;
}
export declare const zodEntityLocation: z.ZodUnion<readonly [z.ZodLiteral<"feedbacks">, z.ZodLiteral<"trigger_actions">, z.ZodLiteral<"local-variables">, z.ZodObject<{
    stepId: z.ZodString;
    setId: z.ZodType<ActionSetId, unknown, z.z.core.$ZodTypeInternals<ActionSetId, unknown>>;
}, z.z.core.$strip>]>;
export type SomeSocketEntityLocation = z.infer<typeof zodEntityLocation>;
export declare function stringifySocketEntityLocation(location: SomeSocketEntityLocation): string;
//# sourceMappingURL=EntityModel.d.ts.map