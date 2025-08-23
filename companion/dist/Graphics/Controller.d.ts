import type { ImageResult } from './ImageResult.js';
import type { CompanionButtonStyleProps } from '@companion-module/base';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import { EventEmitter } from 'events';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { IPageStore } from '../Page/Store.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { VariablesValues } from '../Variables/Values.js';
export interface GraphicsOptions {
    page_direction_flipped: boolean;
    page_plusminus: boolean;
    remove_topbar: boolean;
}
interface GraphicsControllerEvents {
    button_drawn: [location: ControlLocation, render: ImageResult];
    presetDrawn: [controlId: string, render: ImageResult];
    resubscribeFeedbacks: [];
}
export declare class GraphicsController extends EventEmitter<GraphicsControllerEvents> {
    #private;
    constructor(controlsController: ControlsController, pageStore: IPageStore, userConfigController: DataUserConfig, variableValuesController: VariablesValues);
    /**
     * Clear all renders for the specified page, replacing with 'blank' renders
     */
    clearAllForPage(pageNumber: number): void;
    /**
     * Redraw the page controls on every page
     */
    invalidatePageControls(): void;
    /**
     * Draw a preview of a button
     */
    drawPreview(buttonStyle: CompanionButtonStyleProps & {
        style: 'button';
    }): Promise<ImageResult>;
    /**
     * Process an updated userconfig value and update as necessary.
     * @param key - the saved key
     * @param value - the saved value
     */
    updateUserConfig(key: string, value: boolean | number | string): void;
    /**
     * Regenerate the render of a control
     */
    invalidateControl(controlId: string): void;
    /**
     * Regenerate the render of a button at a location
     */
    invalidateButton(location: ControlLocation): void;
    /**
     * Regenerate every button image
     * @param skipInvalidation whether to skip reporting invalidations of each button
     */
    regenerateAll(skipInvalidation?: boolean): void;
    /**
     * Discard any renders for controls that are outside of the valid grid bounds
     */
    discardAllOutOfBoundsControls(): void;
    /**
     * Generate pincode images
     */
    getImagesForPincode(pincode: string): PincodeBitmaps;
    /**
     * Get the cached render of a button
     */
    getCachedRender(location: ControlLocation): ImageResult | undefined;
    /**
     * Get the cached render of a button, or generate a placeholder it if is missing
     */
    getCachedRenderOrGeneratePlaceholder(location: ControlLocation): ImageResult;
}
type PincodeBitmaps = {
    code: ImageResult;
    [index: number]: ImageResult;
};
export {};
