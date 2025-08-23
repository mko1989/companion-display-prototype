import type { ControlWithoutActionSets, ControlWithoutActions, ControlWithStyle, ControlWithoutEvents, ControlWithEntities, ControlWithoutOptions, ControlWithoutPushed } from '../../IControlFragments.js';
import type { PresetButtonModel, NormalButtonOptions, NormalButtonRuntimeProps, ButtonStatus } from '@companion-app/shared/Model/ButtonModel.js';
import type { ButtonStyleProperties, DrawStyleButtonModel } from '@companion-app/shared/Model/StyleModel.js';
import type { ControlDependencies } from '../../ControlDependencies.js';
import type { ImageResult } from '../../../Graphics/ImageResult.js';
import { ControlBase } from '../../ControlBase.js';
import { ControlEntityListPoolButton } from '../../Entities/EntityListPoolButton.js';
/**
 * Class for the preset button control.
 *
 * @author Julian Waller <me@julusian.co.uk>
 * @since 3.0.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ControlButtonPreset extends ControlBase<PresetButtonModel> implements ControlWithStyle, ControlWithoutActions, ControlWithoutEvents, ControlWithoutActionSets, ControlWithEntities, ControlWithoutOptions, ControlWithoutPushed {
    #private;
    readonly type = "preset:button";
    readonly supportsActions = false;
    readonly supportsEvents = false;
    readonly supportsActionSets = false;
    readonly supportsStyle = true;
    readonly supportsLayeredStyle = false;
    readonly supportsEntities = true;
    readonly supportsOptions = false;
    readonly supportsPushed = false;
    readonly entities: ControlEntityListPoolButton;
    /**
     * The current status of this button
     */
    readonly button_status: ButtonStatus;
    /**
     * The config of this button
     */
    options: NormalButtonOptions;
    get lastRender(): ImageResult | null;
    get baseStyle(): ButtonStyleProperties;
    constructor(deps: ControlDependencies, connectionId: string, presetId: string, storage: PresetButtonModel);
    /**
     * Prepare this control for deletion
     */
    destroy(): void;
    /**
     * If this control was imported to a running system, do some data cleanup/validation
     */
    protected postProcessImport(): void;
    /**
     * Get the size of the bitmap render of this control
     */
    getBitmapSize(): {
        width: number;
        height: number;
    } | null;
    /**
     * Get the complete style object of a button
     * @returns the processed style of the button
     */
    getDrawStyle(): DrawStyleButtonModel;
    /**
     * Collect the instance ids, labels, and variables referenced by this control
     * @param foundConnectionIds - instance ids being referenced
     * @param foundConnectionLabels - instance labels being referenced
     * @param foundVariables - variables being referenced
     */
    collectReferencedConnectionsAndVariables(foundConnectionIds: Set<string>, foundConnectionLabels: Set<string>, foundVariables: Set<string>): void;
    /**
     * Rename a connection for variables used in this control
     * @param labelFrom - the old connection short name
     * @param labelTo - the new connection short name
     */
    renameVariables(labelFrom: string, labelTo: string): void;
    /**
     * Propagate variable changes
     * @param allChangedVariables - variables with changes
     */
    onVariablesChanged(allChangedVariables: Set<string>): void;
    /**
     * Update the style fields of this control
     * @param diff - config diff to apply
     * @returns true if any changes were made
     */
    styleSetFields(_diff: Record<string, any>): boolean;
    /**
     * Convert this control to JSON
     * To be sent to the client and written to the db
     * @param clone - Whether to return a cloned object
     */
    toJSON(clone?: boolean): PresetButtonModel;
    /**
     * Get any volatile properties for the control
     */
    toRuntimeJSON(): NormalButtonRuntimeProps;
    addRenderSubscriber(subscriptionId: string): void;
    removeRenderSubscriberAndCheckEmpty(subscriptionId: string): boolean;
    triggerLocationHasChanged(): void;
    pressControl(): void;
}
