import type { UIPresetDefinitionUpdate } from '@companion-app/shared/Model/Presets.js';
import type { EventInstance } from '@companion-app/shared/Model/EventModel.js';
import type { NormalButtonModel, PresetButtonModel } from '@companion-app/shared/Model/ButtonModel.js';
import type { CompanionButtonPresetDefinition, CompanionTextPresetDefinition } from '@companion-module/base';
import { EntityModelType, SomeEntityModel } from '@companion-app/shared/Model/EntityModel.js';
import type { ClientEntityDefinition, EntityDefinitionUpdate } from '@companion-app/shared/Model/EntityDefinitionModel.js';
import { EventEmitter } from 'node:events';
import { ConnectionConfigStore } from './ConnectionConfigStore.js';
type InstanceDefinitionsEvents = {
    readonly updatePresets: [connectionId: string];
};
type RawPresetDefinition = (CompanionButtonPresetDefinition | CompanionTextPresetDefinition) & {
    id: string;
};
/**
 * Class to handle and store the 'definitions' produced by instances.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 3.0.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class InstanceDefinitions extends EventEmitter<InstanceDefinitionsEvents> {
    #private;
    constructor(configStore: ConnectionConfigStore);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        events: import("@trpc/server").TRPCQueryProcedure<{
            input: void;
            output: Record<string, import("@companion-app/shared/Model/Common.js").EventDefinition>;
            meta: object;
        }>;
        presets: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<UIPresetDefinitionUpdate, void, any>;
            meta: object;
        }>;
        actions: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<EntityDefinitionUpdate, void, any>;
            meta: object;
        }>;
        feedbacks: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<EntityDefinitionUpdate, void, any>;
            meta: object;
        }>;
    }>>;
    /**
     * Create a entity item without saving
     * @param connectionId - the id of the instance
     * @param entityType - the type of the entity
     * @param definitionId - the id of the definition
     */
    createEntityItem(connectionId: string, entityType: EntityModelType, definitionId: string): SomeEntityModel | null;
    createEventItem(eventType: string): EventInstance | null;
    /**
     * Forget all the definitions for an instance
     */
    forgetConnection(connectionId: string): void;
    /**
     * Get an entity definition
     */
    getEntityDefinition(entityType: EntityModelType, connectionId: string, definitionId: string): ClientEntityDefinition | undefined;
    convertPresetToPreviewControlModel(connectionId: string, presetId: string): PresetButtonModel | null;
    /**
     * Import a preset to a location
     */
    convertPresetToControlModel(connectionId: string, presetId: string): NormalButtonModel | null;
    /**
     * Set the action definitions for a connection
     */
    setActionDefinitions(connectionId: string, actionDefinitions: Record<string, ClientEntityDefinition>): void;
    /**
     * Set the feedback definitions for a connection
     */
    setFeedbackDefinitions(connectionId: string, feedbackDefinitions: Record<string, ClientEntityDefinition>): void;
    /**
     * Set the preset definitions for a connection
     */
    setPresetDefinitions(connectionId: string, label: string, rawPresets: RawPresetDefinition[]): void;
    /**
     * Update all the variables in the presets to reference the supplied label
     * @param connectionId
     * @param labelTo
     */
    updateVariablePrefixesForLabel(connectionId: string, labelTo: string): void;
}
export {};
