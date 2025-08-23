import imageRs from '@julusian/image-rs';
import type { ImageResult } from '../Graphics/ImageResult.js';
import type { ButtonStyleProperties } from '@companion-app/shared/Model/StyleModel.js';
import type { CompanionAlignment } from '@companion-module/base';
import { SurfaceRotation } from '@companion-app/shared/Model/Surfaces.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
/**
 * Combine rgba components to a 32bit value
 * @param a 0-255
 * @param r 0-255
 * @param g 0-255
 * @param b 0-255
 * @param base
 */
export declare function argb(a: number | string, r: number | string, g: number | string, b: number | string, base?: number): number | false;
/**
 * Convert a 24bit number itno rgb components
 */
export declare const decimalToRgb: (decimal: number) => {
    red: number;
    green: number;
    blue: number;
};
/**
 * Combine rgb components to a 24bit value
 * @param r 0-255
 * @param g 0-255
 * @param b 0-255
 * @param base
 */
export declare const rgb: (r: number | string, g: number | string, b: number | string, base?: number) => number | false;
/**
 * Convert a 24bit/32bit number itno rgb components
 */
export declare const rgbRev: (dec: number) => {
    a: number;
    r: number;
    g: number;
    b: number;
};
/**
 * parse a Companion color number or a css color string and return a css color string
 * @param color
 * @param skipValidation defaults to false
 * @returns a css color string
 */
export declare const parseColor: (color: number | string, skipValidation?: boolean) => string;
/**
 * Parse a css color string to a number
 */
export declare const parseColorToNumber: (color: string | number | Uint8Array) => number | false;
/**
 * @param milliseconds
 */
export declare const delay: (milliseconds: number) => Promise<void>;
export declare const getTimestamp: () => string;
/**
 * Convert a number to a 2 digit string
 */
export declare const convert2Digit: (num: number) => string;
/**
 * Check if Satellite API value is falsey
 */
export declare const isFalsey: (val: any) => boolean;
/**
 * Check if Satellite API value is truthy
 */
export declare const isTruthy: (val: any) => boolean;
export type ParsedParams = Record<string, string | true | undefined>;
/**
 * Parse a Satellite API message
 */
export declare function parseLineParameters(line: string): ParsedParams;
/**
 * Checks if parameter is one of the list and returns it if so.
 * If it is not in the list but a trueish value, the defaultVal will be returned.
 * Otherwise returns null.
 */
export declare function parseStringParamWithBooleanFallback(list: string[], defaultVal: string, parameter: unknown): string | null;
/**
 * Clamp a value to be within a range
 */
export declare function clamp(val: number, min: number, max: number): number;
/**
 * Translate rotation to @julusian/image-rs equivalent
 */
export declare function translateRotation(rotation: SurfaceRotation | null): imageRs.RotationMode | null;
/**
 * Offset a SurfaceRotation by a given amount in 90° steps
 * @param rotation - the rotation to apply the offset to
 * @param offset - the amount to offset by, will be rounded to full quarters
 */
export declare function offsetRotation(rotation: SurfaceRotation | null, offset: number): SurfaceRotation | null;
/**
 * Transform a button image render to the format needed for a surface integration
 */
export declare function transformButtonImage(render: ImageResult, rotation: SurfaceRotation | null, targetWidth: number, targetHeight: number, targetFormat: imageRs.PixelFormat): Promise<Buffer>;
/**
 * Show an fatal error message to the user, and exit
 */
export declare function showFatalError(title: string, message: string): void;
/**
 * Show an error message to the user
 */
export declare function showErrorMessage(title: string, message: string): void;
/**
 * Send message over IPC to parent
 */
export declare function sendOverIpc(data: any): void;
/**
 * Whether the application is packaged with webpack
 */
export declare function isPackaged(): boolean;
/**
 * Get the size of the bitmap for a button
 */
export declare function GetButtonBitmapSize(userConfig: DataUserConfig, style: ButtonStyleProperties): {
    width: number;
    height: number;
};
export declare function SplitVariableId(variableId: string): [string, string];
export declare function TrySplitVariableId(variableId: string): [string, string] | null;
export type HorizontalAlignment = 'left' | 'right' | 'center';
export type VerticalAlignment = 'top' | 'bottom' | 'center';
/**
 * Parse an alignment value
 * @param alignment
 * @param validate Throw if value is invalid
 */
export declare function ParseAlignment(alignment: string, validate?: boolean): [horizontal: HorizontalAlignment, vertical: VerticalAlignment, full: CompanionAlignment];
