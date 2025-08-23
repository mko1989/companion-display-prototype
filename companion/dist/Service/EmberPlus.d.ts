import { Model as EmberModel } from 'emberplus-connection';
import { ServiceBase } from './Base.js';
import type { EmberValue } from 'emberplus-connection/dist/types/types.js';
import type { ImageResult } from '../Graphics/ImageResult.js';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import type { ServiceApi } from './ServiceApi.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { IPageStore } from '../Page/Store.js';
/**
 * Class providing the Ember+ api.
 *
 * @author Balte de Wit <contact@balte.nl>
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 2.1.1
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ServiceEmberPlus extends ServiceBase {
    #private;
    constructor(serviceApi: ServiceApi, userconfig: DataUserConfig, pageStore: IPageStore);
    /**
     * Close the socket before deleting it
     */
    protected close(): void;
    /**
     * Handle events relayed via #serviceApi
     */
    private startEventListeners;
    /**
     * Start the service if it is not already running
     */
    protected listen(): void;
    /**
     * Process a received command
     * @param parameter - the raw path
     * @param value - the new value
     * @returns <code>true</code> if the command was successfully parsed
     */
    setValue(parameter: EmberModel.NumberedTreeNodeImpl<any>, value: EmberValue): Promise<boolean>;
    /**
     * Send the latest bank state to the page/bank indicated
     * @param location - the location of the control
     * @param pushed - the state
     * @param checks the <code>surfaceId</code> to ensure that Ember+ doesn't loop its own state change back
     */
    updateButtonState(location: ControlLocation, pushed: boolean, surfaceId: string | undefined): void;
    /**
     * Send the latest bank text to the page/bank indicated
     */
    onButtonDrawn(location: ControlLocation, render: ImageResult): void;
    /**
     * Process an updated userconfig value and enable/disable the module, if necessary.
     */
    updateUserConfig(key: string, value: boolean | number | string): void;
    /**
     * Debounce provider restarts
     */
    debounceRestart: import("debounce-fn").DebouncedFunction<[], void | undefined>;
}
