import type { DrawStyleButtonModel } from '@companion-app/shared/Model/StyleModel.js';
export type ImageResultStyle = DrawStyleButtonModel | 'pagenum' | 'pageup' | 'pagedown';
export declare class ImageResult {
    #private;
    /**
     * Image pixel buffer
     */
    readonly buffer: Buffer;
    /**
     * Image pixel buffer width
     */
    readonly bufferWidth: number;
    /**
     * Image pixel buffer height
     */
    readonly bufferHeight: number;
    /**
     * Image draw style
     */
    readonly style: ImageResultStyle | undefined;
    /**
     * Last updated time
     */
    readonly updated: number;
    constructor(buffer: Buffer, width: number, height: number, dataUrl: string, style: ImageResultStyle | undefined);
    /**
     * Get the image as a data url which can be used by a web base client
     */
    get asDataUrl(): string;
    get bgcolor(): number;
}
