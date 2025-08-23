import { ImageResult } from './ImageResult.js';
import type { GraphicsOptions } from './Controller.js';
import type { DrawStyleModel } from '@companion-app/shared/Model/StyleModel.js';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
export declare class GraphicsRenderer {
    #private;
    /**
     * Draw the image for an empty button
     */
    static drawBlank(options: GraphicsOptions, location: ControlLocation | null): ImageResult;
    static wrapDrawButtonImage(buffer: Buffer, width: number, height: number, dataUrl: string, draw_style: DrawStyleModel['style'] | undefined, drawStyle: DrawStyleModel): ImageResult;
    /**
     * Draw the image for a btuton
     */
    static drawButtonImageUnwrapped(options: GraphicsOptions, drawStyle: DrawStyleModel, location: ControlLocation | undefined, pagename: string | undefined): Promise<{
        buffer: Buffer;
        width: number;
        height: number;
        dataUrl: string;
        draw_style: DrawStyleModel['style'] | undefined;
    }>;
    /**
     * Draw pincode entry button for given number
     * @param num Display number
     */
    static drawPincodeNumber(num: number): ImageResult;
    /**
     * Draw pincode entry button
     */
    static drawPincodeEntry(code: string | undefined): ImageResult;
}
