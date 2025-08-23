import { Canvas, SKRSContext2D } from '@napi-rs/canvas';
import type { HorizontalAlignment, VerticalAlignment } from '../Resources/Util.js';
type LineOrientation = 'inside' | 'center' | 'outside';
/**
 * Class for generating an image and rendering some content to it
 */
export declare class Image {
    #private;
    readonly canvas: Canvas;
    readonly context2d: SKRSContext2D;
    readonly width: number;
    readonly height: number;
    readonly realwidth: number;
    readonly realheight: number;
    /**
     * Create an image
     * @param width the width of the image in integer
     * @param height the height of the image in integer
     * @param oversampling a factor of how much more pixels the image should have in width and height
     */
    constructor(width: number, height: number, oversampling: number);
    /**
     * fills the whole image with a color
     * @param color CSS color string
     * @returns success
     */
    fillColor(color: string): boolean;
    /**
     * draws a line between two given points
     * @param x1
     * @param y1
     * @param x2
     * @param y2
     * @param color CSS color string
     * @param lineWidth
     */
    line(x1: number, y1: number, x2: number, y2: number, color: string, lineWidth?: number): boolean;
    /**
     * draws a horizontal line at given height from top
     * @param y
     * @param color CSS color string
     * @returns success
     */
    horizontalLine(y: number, color: string): boolean;
    /**
     * draws a vertical line at given distance from left
     * @param x
     * @param color CSS color string
     * @returns success
     */
    verticalLine(x: number, color: string): boolean;
    /**
     * draws a box with optional fill color and optional outline
     * @param x1
     * @param y1
     * @param x2
     * @param y2
     * @param color CSS string fill color, unfilled if undefined
     * @param strokeColor CSS string line color, no line if undefined
     * @param lineWidth line width defaults to 1
     * @param lineOrientation defaults to 'inside'
     * @returns something has been drawn
     */
    box(x1: number, y1: number, x2: number, y2: number, color?: string, strokeColor?: string, lineWidth?: number, lineOrientation?: LineOrientation): boolean;
    /**
     * Draws an outline rectangle
     * @param x1 position of left edge
     * @param y1 position of top edge
     * @param x2 position of right edge
     * @param y2 position of bottom edge
     * @param color color string
     * @param lineWidth line width
     * @param  lineOrientation direction of lines in regard to the edges
     * @returns returns true if a visible rectangle has been drawn
     */
    boxLine(x1: number, y1: number, x2: number, y2: number, color: string, lineWidth?: number, lineOrientation?: LineOrientation): boolean;
    /**
     * Draws an image to the canvas from PGN data
     * the image can be fitted and cropped to the canvas in many variations
     * @param data base64 encoded buffer with the raw PGN data
     * @param xStart left position where to place the image
     * @param yStart top position where to place the image
     * @param width width of the bounding box where to place the image
     * @param height height of the bounding box where to place the image
     * @param halign horizontal alignment of the image in the bounding box (defaults to center)
     * @param valign vertical alignment of the image in the bounding box (defaults to center)
     * @param scale the size factor of the image. Number scales by specified amount, fill scales to fill the bounding box neglecting aspect ratio, crop scales to fill the bounding box and crop if necessary, fit scales to fit the bounding box with the longer side
     */
    drawFromPNGdata(data: Buffer, xStart?: number, yStart?: number, width?: number, height?: number, halign?: HorizontalAlignment, valign?: VerticalAlignment, scale?: number | 'crop' | 'fill' | 'fit' | 'fit_or_shrink'): Promise<void>;
    /**
     * draws a single line of left aligned text
     * the line length is not wrapped or limited and may extend beyond the canvas
     * @param x left position where to start the line
     * @param y top position where to start the line
     * @param text
     * @param color CSS color string
     * @param fontsize Em height
     * @param dummy Don't actually draw anything just return the text width
     * @returns width of the line
     */
    drawTextLine(x: number, y: number, text: string, color: string, fontsize: number, dummy?: boolean): number;
    /**
     * draws a single line of aligned text, doesn't care for line breaks or length
     * @param x horizontal value of the alignment point
     * @param y vertical value of the alignment point
     * @param text
     * @param color CSS color string
     * @param fontsize Em height
     * @param halignment defaults to 'center'
     * @param valignment defaults to 'center'
     * @returns the width of the line
     */
    drawTextLineAligned(x: number, y: number, text: string, color: string, fontsize: number, halignment?: HorizontalAlignment, valignment?: VerticalAlignment): number;
    /**
     * Draws aligned text in an boxed area.
     * @param x bounding box top left horizontal value
     * @param y bounding box top left vertical value
     * @param w bounding box width
     * @param h bounding box height
     * @param text the text to draw
     * @param color CSS color string
     * @param fontsize height of font, either pixels or 'auto'
     * @param halign horizontal alignment left, center, right
     * @param valign vertical alignment top, center, bottom
     * @returns returns true if text fits
     */
    drawAlignedText(x: number, y: number, w: number, h: number, text: string, color: string, fontsize?: number | 'auto', halign?: HorizontalAlignment, valign?: VerticalAlignment): boolean;
    /**
     * drawPixeBuffer
     *
     * Buffer can be either a buffer, or base64 encoded string.
     * Type can be set to either 'buffer' or 'base64' according to your input data.
     * Width and height is information about your buffer, not scaling.
     *
     * The buffer data is expected to be RGB or ARGB data, 1 byte per color,
     * horizontally. Top left is first three bytes.
     *
     * @param x left position of insert point
     * @param y top position of insert point
     * @param width integer information of the width of the buffer
     * @param height integer information of the height of the buffer
     * @param bufferRaw
     * @param format pixel format of the buffer, if known
     * @param scale scaling factor
     */
    drawPixelBuffer(x: number, y: number, width: number, height: number, bufferRaw: Buffer | Uint8Array | string, format?: 'RGB' | 'RGBA' | 'ARGB', scale?: number): void;
    /**
     * Draws a border around the button
     * @param depth width of the border
     * @param color CSS color of the border
     * @returns true if there is a visible border
     */
    drawBorder(depth?: number, color?: string): boolean;
    /**
     * Draws a triangle in a corner
     * @param depth
     * @param color CSS color string
     * @param halign defaults to 'left'
     * @param valign defaults to 'top'
     * @returns success
     */
    drawCornerTriangle(depth: number, color: string, halign?: HorizontalAlignment, valign?: VerticalAlignment): boolean;
    /**
     * Draws an outline path from some points
     * @param pathPoints an array of x and y points
     * @param color CSS color
     * @param lineWidth defaults to 1
     * @param close if true close the path from last point to first point, if last and first point are identical path will be autoclosed
     * @returns success
     */
    drawPath(pathPoints: number[][], color: string, lineWidth?: number, close?: boolean): boolean;
    /**
     * Draws a filled path from some points
     * @param pathPoints an array of x and y points
     * @param color CSS color
     * @returns success
     */
    drawFilledPath(pathPoints: number[][], color: string): boolean;
    /**
     * returns the pixels of the image in a buffer
     * color order is RGBA
     * @returns RGBA buffer of the pixels
     */
    buffer(): Buffer;
    /**
     * returns the image as a data-url
     */
    toDataURLSync(): string;
}
export {};
