import type { Registry } from '../Registry.js';
import type { RunActionExtras } from '../Instance/Wrapper.js';
import type { ControlEntityInstance } from './Entities/EntityInstance.js';
/**
 * Class to handle execution of actions.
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
export declare class ActionRunner {
    #private;
    constructor(registry: Pick<Registry, 'internalModule' | 'instance'>);
    /**
     * Run multiple actions
     */
    runMultipleActions(actions0: ControlEntityInstance[], extras: RunActionExtras, executeSequential?: boolean): Promise<void>;
}
export declare class ControlActionRunner {
    #private;
    get hasRunningChains(): boolean;
    constructor(actionRunner: ActionRunner, controlId: string, triggerRedraw: () => void);
    runActions(actions: ControlEntityInstance[], extras: Omit<RunActionExtras, 'controlId' | 'abortDelayed' | 'executionMode'>): Promise<void>;
    abortAll(exceptSignal: AbortSignal | null): boolean;
    abortSingle(exceptSignal: AbortSignal): boolean;
}
