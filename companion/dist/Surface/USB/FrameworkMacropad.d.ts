import { EventEmitter } from 'events';
import { HIDAsync } from 'node-hid';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
/**
 * This is an implementation of a simple HID device for the framework macropad.
 * It is unlikely that this module will get much use, it is more of a toy than useful for production.
 * Hardware: https://frame.work/gb/en/products/16-rgb-macropad
 * It uses a custom firmware available from https://github.com/Julusian/framework_qmk_firmware
 */
export declare class SurfaceUSBFrameworkMacropad extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(devicePath: string, device: HIDAsync);
    /**
     * Open a framework macropad
     */
    static create(devicePath: string): Promise<SurfaceUSBFrameworkMacropad>;
    /**
     * Process the information from the GUI and what is saved in database
     * @returns false when nothing happens
     */
    setConfig(config: Record<string, any>, force?: boolean): void;
    quit(): void;
    clearDeck(): void;
    /**
     * Draw a button
     */
    draw(x: number, y: number, render: ImageResult): void;
}
