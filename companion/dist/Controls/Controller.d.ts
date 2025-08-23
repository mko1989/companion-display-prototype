import { ActionRunner } from './ActionRunner.js';
import { ActionRecorder } from './ActionRecorder.js';
import { ControlTrigger } from './ControlTypes/Triggers/Trigger.js';
import { TriggerEvents } from './TriggerEvents.js';
import type { SomeButtonModel } from '@companion-app/shared/Model/ButtonModel.js';
import type { TriggerCollection, TriggerModel } from '@companion-app/shared/Model/TriggerModel.js';
import type { SomeControl } from './IControlFragments.js';
import type { Registry } from '../Registry.js';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import { EventEmitter } from 'events';
import type { ControlCommonEvents } from './ControlDependencies.js';
import { SomeControlModel } from '@companion-app/shared/Model/Controls.js';
import { CompanionVariableValues } from '@companion-module/base';
import type { VariablesAndExpressionParser } from '../Variables/VariablesAndExpressionParser.js';
import { ControlButtonPreset } from './ControlTypes/Button/Preset.js';
/**
 * The class that manages the controls
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 1.0.4
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ControlsController {
    #private;
    /**
     * Actions runner
     */
    readonly actionRunner: ActionRunner;
    /**
     * Actions recorder
     */
    readonly actionRecorder: ActionRecorder;
    /**
     * Triggers events
     */
    readonly triggers: TriggerEvents;
    constructor(registry: Registry, controlEvents: EventEmitter<ControlCommonEvents>);
    /**
     * Abort all delayed actions across all controls
     */
    abortAllDelayedActions(exceptSignal: AbortSignal | null): void;
    /**
     * Check the connection-status of every control
     */
    checkAllStatus: import("debounce-fn").DebouncedFunction<[], void | undefined>;
    /**
     * Remove any tracked state for a connection
     */
    clearConnectionState(connectionId: string): void;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watchControl: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                controlId: string;
            };
            output: AsyncIterable<import("@companion-app/shared/Model/Controls.js").UIControlUpdateConfig | import("@companion-app/shared/Model/Controls.js").UIControlUpdateRuntime | import("@companion-app/shared/Model/Controls.js").UIControlUpdateDestroy | {
                type: "init";
                config: any;
                runtime: Record<string, any>;
            }, void, any>;
            meta: object;
        }>;
        importPreset: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                connectionId: string;
                presetId: string;
                location: unknown;
            };
            output: string | null;
            meta: object;
        }>;
        resetControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                location: unknown;
                newType?: string | undefined;
            };
            output: void;
            meta: object;
        }>;
        moveControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                fromLocation: unknown;
                toLocation: unknown;
            };
            output: boolean;
            meta: object;
        }>;
        copyControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                fromLocation: unknown;
                toLocation: unknown;
            };
            output: boolean;
            meta: object;
        }>;
        swapControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                fromLocation: unknown;
                toLocation: unknown;
            };
            output: boolean;
            meta: object;
        }>;
        hotPressControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                location: unknown;
                direction: boolean;
                surfaceId: string;
            };
            output: void;
            meta: object;
        }>;
        hotRotateControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                location: unknown;
                direction: boolean;
                surfaceId: string;
            };
            output: void;
            meta: object;
        }>;
        setStyleFields: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                controlId: string;
                styleFields: Record<string, any>;
            };
            output: boolean;
            meta: object;
        }>;
        setOptionsField: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                controlId: string;
                key: string;
                value: any;
            };
            output: boolean;
            meta: object;
        }>;
        activeLearn: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/ActiveLearn.js").ActiveLearnUpdate, void, any>;
                meta: object;
            }>;
        }>>;
        triggers: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            collections: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
                ctx: import("../UI/TRPC.js").TrpcContext;
                meta: object;
                errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
                transformer: false;
            }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
                add: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        collectionName: string;
                    };
                    output: string;
                    meta: object;
                }>;
                setEnabled: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        collectionId: string;
                        enabled: boolean;
                    };
                    output: void;
                    meta: object;
                }>;
                watchQuery: import("@trpc/server").TRPCSubscriptionProcedure<{
                    input: void;
                    output: AsyncIterable<import("@companion-app/shared/Model/Collections.js").CollectionBase<import("@companion-app/shared/Model/TriggerModel.js").TriggerCollectionData>[], void, any>;
                    meta: object;
                }>;
                remove: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        collectionId: string;
                    };
                    output: void;
                    meta: object;
                }>;
                setName: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        collectionId: string;
                        collectionName: string;
                    };
                    output: void;
                    meta: object;
                }>;
                reorder: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        collectionId: string;
                        parentId: string | null;
                        dropIndex: number;
                    };
                    output: void;
                    meta: object;
                }>;
            }>>;
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/TriggerModel.js").TriggersUpdate, any, any>;
                meta: object;
            }>;
            create: import("@trpc/server").TRPCMutationProcedure<{
                input: void;
                output: string;
                meta: object;
            }>;
            delete: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                };
                output: boolean;
                meta: object;
            }>;
            clone: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                };
                output: string | false;
                meta: object;
            }>;
            testActions: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                };
                output: boolean;
                meta: object;
            }>;
            reorder: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionId: string | null;
                    controlId: string;
                    dropIndex: number;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
        events: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventType: string;
                };
                output: boolean;
                meta: object;
            }>;
            setEnabled: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventId: string;
                    enabled: boolean;
                };
                output: boolean;
                meta: object;
            }>;
            setHeadline: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventId: string;
                    headline: string;
                };
                output: boolean;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventId: string;
                };
                output: boolean;
                meta: object;
            }>;
            duplicate: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventId: string;
                };
                output: boolean;
                meta: object;
            }>;
            setOption: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventId: string;
                    key: string;
                    value: any;
                };
                output: boolean;
                meta: object;
            }>;
            reorder: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    oldIndex: number;
                    newIndex: number;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
        entities: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    ownerId: unknown;
                    connectionId: string;
                    entityType: import("@companion-app/shared/Model/EntityModel.js").EntityModelType;
                    entityDefinition: string;
                };
                output: string | null;
                meta: object;
            }>;
            learnOptions: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                };
                output: boolean;
                meta: object;
            }>;
            setEnabled: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    enabled: boolean;
                };
                output: boolean;
                meta: object;
            }>;
            setHeadline: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    headline: string;
                };
                output: boolean;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                };
                output: boolean;
                meta: object;
            }>;
            duplicate: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                };
                output: boolean;
                meta: object;
            }>;
            setOption: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    key: string;
                    value: any;
                };
                output: boolean;
                meta: object;
            }>;
            setConnection: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    connectionId: string;
                };
                output: boolean;
                meta: object;
            }>;
            setInverted: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    isInverted: boolean;
                };
                output: boolean;
                meta: object;
            }>;
            move: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    moveEntityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    moveEntityId: string;
                    newOwnerId: unknown;
                    newEntityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    newIndex: number;
                };
                output: boolean;
                meta: object;
            }>;
            setStyleSelection: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    selected: string[];
                };
                output: boolean;
                meta: object;
            }>;
            setStyleValue: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    key: string;
                    value: any;
                };
                output: boolean;
                meta: object;
            }>;
            setVariableName: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    name: string;
                };
                output: boolean;
                meta: object;
            }>;
            setVariableValue: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    value: any;
                };
                output: boolean;
                meta: object;
            }>;
            localVariableValues: import("@trpc/server").TRPCQueryProcedure<{
                input: {
                    controlId: string;
                };
                output: CompanionVariableValues;
                meta: object;
            }>;
        }>>;
        actionSets: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                };
                output: boolean;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                    setId: number;
                };
                output: boolean;
                meta: object;
            }>;
            rename: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                    oldSetId: number;
                    newSetId: number;
                };
                output: boolean;
                meta: object;
            }>;
            setRunWhileHeld: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                    setId: number;
                    runWhileHeld: boolean;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
        steps: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                };
                output: string | false;
                meta: object;
            }>;
            duplicate: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                };
                output: boolean;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                };
                output: boolean;
                meta: object;
            }>;
            swap: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId1: string;
                    stepId2: string;
                };
                output: boolean;
                meta: object;
            }>;
            setCurrent: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                };
                output: boolean;
                meta: object;
            }>;
            rename: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                    newName: string;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
    }>>;
    /**
     * Create a new control class instance
     * TODO: This should be private
     * @param controlId Id of the control
     * @param category 'button' | 'trigger' | 'all'
     * @param controlObj The existing configuration of the control, or string type if it is a new control. Note: the control must be given a clone of an object
     * @param isImport Whether this is an import, and needs additional processing
     */
    createClassForControl(controlId: string, category: 'button' | 'trigger' | 'all', controlObj: SomeControlModel | string, isImport: boolean): SomeControl<any> | null;
    /**
     * Update all controls to forget a connection
     */
    forgetConnection(connectionId: string): void;
    /**
     * Get all of the populated controls
     */
    getAllControls(): ReadonlyMap<string, SomeControl<any>>;
    /**
     * Get all of the trigger controls
     */
    getAllTriggers(): ControlTrigger[];
    /**
     * Get a control if it has been populated
     */
    getControl(controlId: string): SomeControl<any> | undefined;
    /**
     * Get a Trigger control if it exists
     */
    getTrigger(triggerId: string): ControlTrigger | undefined;
    /**
     * Import a control
     */
    importControl(location: ControlLocation, definition: SomeButtonModel, forceControlId?: string): string | null;
    /**
     * Import a trigger
     */
    importTrigger(controlId: string, definition: TriggerModel): boolean;
    /**
     * Initialise the controls
     */
    init(): void;
    /**
     * Propagate variable changes to the controls
     */
    onVariablesChanged(allChangedVariablesSet: Set<string>, fromControlId: string | null): void;
    /**
     * Execute a press of a control
     * @param controlId Id of the control
     * @param pressed Whether the control is pressed
     * @param surfaceId The surface that initiated this press
     * @param force Trigger actions even if already in the state
     */
    pressControl(controlId: string, pressed: boolean, surfaceId: string | undefined, force?: boolean): boolean;
    /**
     * Execute rotation of a control
     * @param controlId Id of the control
     * @param direction Whether the control is rotated to the right
     * @param surfaceId The surface that initiated this rotate
     */
    rotateControl(controlId: string, direction: boolean, surfaceId: string | undefined): boolean;
    /**
     * Rename a connection for variables used in the controls
     * @param labelFrom - the old connection short name
     * @param labelTo - the new connection short name
     */
    renameVariables(labelFrom: string, labelTo: string): void;
    /**
     * Delete a control
     */
    deleteControl(controlId: string): void;
    discardTriggerCollections(): void;
    exportTriggerCollections(): TriggerCollection[];
    replaceTriggerCollections(collections: TriggerCollection[]): void;
    /**
     * Create a control
     * Danger: This will not delete an existing control from the specified location
     * @param location Location to place in the grid
     * @param newType The type of the new control to create (if any)
     * @returns controlId
     * @access public
     */
    createButtonControl(location: ControlLocation, newType: string): string | null;
    setTriggerCollectionEnabled(collectionId: string, enabled: boolean | 'toggle'): void;
    isTriggerCollectionEnabled(collectionId: string, onlyDirect: boolean): boolean;
    /**
     * Find or create a preset temporary control
     * These are non-persistent controls that are used to perform the reactive drawing of a preset.
     */
    getOrCreatePresetControl(connectionId: string, presetId: string): ControlButtonPreset | null;
    /**
     * Update values for some feedbacks
     * @param connectionId
     * @param result - object containing new values for the feedbacks that have changed
     */
    updateFeedbackValues(connectionId: string, result: NewFeedbackValue[]): void;
    /**
     * Prune any items on controls which belong to an unknown connectionId
     * @access public
     */
    verifyConnectionIds(): void;
    createVariablesAndExpressionParser(controlId: string | null | undefined, overrideVariableValues: CompanionVariableValues | null): VariablesAndExpressionParser;
}
export interface NewFeedbackValue {
    id: string;
    controlId: string;
    value: any;
}
