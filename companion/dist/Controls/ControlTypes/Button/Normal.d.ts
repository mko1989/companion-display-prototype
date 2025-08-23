import { ButtonControlBase } from './Base.js';
import type { ControlWithActionSets, ControlWithActions, ControlWithStyle, ControlWithoutEvents } from '../../IControlFragments.js';
import type { NormalButtonModel, NormalButtonOptions, NormalButtonRuntimeProps } from '@companion-app/shared/Model/ButtonModel.js';
import type { ButtonStyleProperties, DrawStyleButtonModel } from '@companion-app/shared/Model/StyleModel.js';
import type { ControlDependencies } from '../../ControlDependencies.js';
import type { ControlActionSetAndStepsManager } from '../../Entities/ControlActionSetAndStepsManager.js';
/**
 * Class for the stepped button control.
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
export declare class ControlButtonNormal extends ButtonControlBase<NormalButtonModel, NormalButtonOptions> implements ControlWithStyle, ControlWithActions, ControlWithoutEvents, ControlWithActionSets {
    #private;
    readonly type = "button";
    /**
     * The defaults style for a button
     */
    static DefaultStyle: ButtonStyleProperties;
    readonly supportsActions = true;
    readonly supportsEvents = false;
    readonly supportsActionSets = true;
    readonly supportsStyle = true;
    readonly supportsLayeredStyle = false;
    get baseStyle(): ButtonStyleProperties;
    get actionSets(): ControlActionSetAndStepsManager;
    constructor(deps: ControlDependencies, controlId: string, storage: NormalButtonModel | null, isImport: boolean);
    /**
     * Prepare this control for deletion
     */
    destroy(): void;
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
     * Update an option field of this control
     */
    optionsSetField(key: string, value: any): boolean;
    /**
     * Update the style fields of this control
     * @param diff - config diff to apply
     * @returns true if any changes were made
     */
    styleSetFields(diff: Record<string, any>): boolean;
    /**
     * Convert this control to JSON
     * To be sent to the client and written to the db
     * @param clone - Whether to return a cloned object
     */
    toJSON(clone?: boolean): NormalButtonModel;
    /**
     * Get any volatile properties for the control
     */
    toRuntimeJSON(): NormalButtonRuntimeProps;
}
