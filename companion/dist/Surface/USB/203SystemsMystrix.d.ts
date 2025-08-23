import { EventEmitter } from 'events';
import HID from 'node-hid';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
/**
 * This is an implementation of a simple MIDI device for the 203 Systems Mystrix control surface.
 * Hardware: https://203.io/
 * It uses a specific OS available from https://github.com/203Electronics/MatrixOS
 * This driver targets the Matrix OS's Companion APP,
 */
export declare class SurfaceUSB203SystemsMystrix extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(devicePath: string, device: HID.HID);
    /**
     * Open a 203 Systems Mystrix
     */
    static create(devicePath: string): Promise<SurfaceUSB203SystemsMystrix>;
    /**
     * Process the information from the GUI and what is saved in database
     */
    setConfig(config: Record<string, any>, force?: boolean): void;
    quit(): void;
    clearDeck(): void;
    /**
     * Draw a button
     */
    draw(x: number, y: number, render: ImageResult): void;
}
