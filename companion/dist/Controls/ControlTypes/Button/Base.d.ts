import { ControlBase } from '../../ControlBase.js';
import type { ControlWithEntities, ControlWithOptions, ControlWithPushed } from '../../IControlFragments.js';
import type { ButtonOptionsBase, ButtonStatus } from '@companion-app/shared/Model/ButtonModel.js';
import type { ControlDependencies } from '../../ControlDependencies.js';
import { ControlActionRunner } from '../../ActionRunner.js';
import { ControlEntityListPoolButton } from '../../Entities/EntityListPoolButton.js';
import type { DrawStyleButtonStateProps } from '@companion-app/shared/Model/StyleModel.js';
/**
 * Abstract class for a editable button control.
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
export declare abstract class ButtonControlBase<TJson, TOptions extends ButtonOptionsBase> extends ControlBase<TJson> implements ControlWithEntities, ControlWithOptions, ControlWithPushed {
    #private;
    readonly supportsEntities = true;
    readonly supportsOptions = true;
    readonly supportsPushed = true;
    /**
     * The defaults options for a button
     */
    static DefaultOptions: ButtonOptionsBase;
    /**
     * The current status of this button
     */
    button_status: ButtonStatus;
    /**
     * The config of this button
     */
    options: TOptions;
    /**
     * Whether this button is currently pressed
     */
    pushed: boolean;
    readonly entities: ControlEntityListPoolButton;
    protected readonly actionRunner: ControlActionRunner;
    constructor(deps: ControlDependencies, controlId: string, debugNamespace: string);
    /**
     * Abort pending delayed actions for a control
     * @param skip_up Mark button as released
     */
    abortDelayedActions(skip_up: boolean, exceptSignal: AbortSignal | null): void;
    abortDelayedActionsSingle(skip_up: boolean, exceptSignal: AbortSignal): void;
    /**
     * Abort any running 'while held' timers
     */
    private abortRunningHoldTimers;
    /**
     * Check the status of a control, and re-draw if needed
     * @param redraw whether to perform a draw
     * @returns whether the status changed
     */
    checkButtonStatus: (redraw?: boolean) => boolean;
    /**
     * Prepare this control for deletion
     */
    destroy(): void;
    protected getDrawStyleButtonStateProps(): DrawStyleButtonStateProps;
    abstract onVariablesChanged(allChangedVariables: Set<string>): void;
    /**
     * Update an option field of this control
     */
    optionsSetField(key: string, value: any): boolean;
    /**
     * If this control was imported to a running system, do some data cleanup/validation
     */
    protected postProcessImport(): void;
    /**
     * Execute a press of this control
     * @param pressed Whether the control is pressed
     * @param surfaceId The surface that initiated this press
     * @param force Trigger actions even if already in the state
     */
    pressControl(pressed: boolean, surfaceId: string | undefined, force: boolean): void;
    /**
     * Execute a rotate of this control
     * @param direction Whether the control was rotated to the right
     * @param surfaceId The surface that initiated this rotate
     */
    rotateControl(direction: boolean, surfaceId: string | undefined): void;
    /**
     * Set the button as being pushed.
     * Notifies interested observers
     * @param direction new state
     * @param surfaceId surface which triggered the change
     * @returns the pushed state changed
     */
    setPushed(direction: boolean, surfaceId?: string): boolean;
    /**
     * Inform the control that it has been moved, and anything relying on its location must be invalidated
     */
    triggerLocationHasChanged(): void;
}
