import type { AppInfo } from '../Registry.js';
import type { IPageStore } from '../Page/Store.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { SurfaceController } from '../Surface/Controller.js';
import type { VariablesController } from '../Variables/Controller.js';
import { VariablesValuesEvents } from '../Variables/Values.js';
import { VariablesCustomVariableEvents } from '../Variables/CustomVariable.js';
import type { CompanionVariableValue } from '@companion-module/base';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import type { DrawStyleModel } from '@companion-app/shared/Model/StyleModel.js';
import type { ImageResult } from '../Graphics/ImageResult.js';
import type { GraphicsController } from '../Graphics/Controller.js';
import { ActionRecorderEvents } from '../Controls/ActionRecorder.js';
import { RecordSessionInfo } from '@companion-app/shared/Model/ActionRecorderModel.js';
import EventEmitter from 'events';
/**
 * Class providing an abstract api for consumption by services.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 4.0.0
 * @copyright 2025 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
type ServiceApiEvents = Pick<VariablesValuesEvents, 'variables_changed'> | Pick<ActionRecorderEvents, 'action_recorder_is_running'> | Pick<VariablesCustomVariableEvents, 'custom_variable_definition_changed'>;
export declare class ServiceApi extends EventEmitter<ServiceApiEvents> {
    #private;
    get appInfo(): AppInfo;
    constructor(appInfo: AppInfo, pageStore: IPageStore, controlController: ControlsController, surfaceController: SurfaceController, variablesController: VariablesController, graphicsController: GraphicsController);
    /**
     * Set the value of a custom variable
     * @param name
     * @param value
     * @returns Failure reason, if any
     */
    setCustomVariableValue(name: string, value: CompanionVariableValue): string | null;
    /**
     * Get the value of a custom variable
     * @param name
     * @returns The value of the variable
     */
    getCustomVariableValue(name: string): CompanionVariableValue | undefined;
    /**
     * Get the description of a custom variable
     * @param name
     * @returns The description of the variable
     */
    getCustomVariableDescription(name: string): string;
    /**
     * Get the value of a connection variable
     * @param connectionLabel
     * @param variableName
     * @returns The value of the variable
     */
    getConnectionVariableValue(connectionLabel: string, variableName: string): CompanionVariableValue | undefined;
    /**
     * Get the description of a connection variable
     * @param connectionLabel
     * @param variableName
     * @returns The description of the variable
     */
    getConnectionVariableDescription(connectionLabel: string, variableName: string): string | undefined;
    /**
     * Get the a connections defined variable names
     * @param connectionLabel
     * @returns Array of defined variable names
     */
    getConnectionVariableDefinitions(connectionLabel: string): string[] | undefined;
    /**
     * Get the a defined custom variable names
     * @returns Array of defined variable names
     */
    getCustomVariableDefinitions(): string[] | undefined;
    triggerRescanForSurfaces(): Promise<void>;
    /**
     * Get the if of the control at the given page and bank index
     */
    getControlIdAtOldBankIndex(page: number, bank: number): string | null;
    /**
     * Get the id of the control at the given location
     */
    getControlIdAt(location: ControlLocation): string | null;
    pressControl(controlId: string, pressed: boolean, surfaceId: string): boolean;
    rotateControl(controlId: string, direction: boolean, surfaceId: string): boolean;
    getControl(controlId: string): ServiceApiControl | null;
    /**
     * Get the page id for a given page number
     */
    getPageIdForNumber(pageNumber: number): string | null;
    getPageNumberForId(pageId: string): number | null;
    getFirstPageId(): string;
    surfaceSetPage(surfaceId: string, pageId: string): void;
    surfacePageUp(surfaceId: string): void;
    surfacePageDown(surfaceId: string): void;
    getCachedRenderOrGeneratePlaceholder(location: ControlLocation): ImageResult;
    actionRecorderDiscardActions(): void;
    actionRecorderSetRecording(isRunning: boolean): void;
    actionRecorderGetSession(): RecordSessionInfo;
}
export interface ServiceApiControl {
    readonly controlId: string;
    setCurrentStep: ((step: number) => boolean) | undefined;
    getDrawStyle: (() => DrawStyleModel | null) | undefined;
    setStyleFields: ((diff: Record<string, any>) => void) | undefined;
}
export {};
