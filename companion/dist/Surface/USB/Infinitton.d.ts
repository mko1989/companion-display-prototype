import { EventEmitter } from 'events';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
export declare class SurfaceUSBInfinitton extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(devicePath: string);
    /**
     * Open an infinitton
     */
    static create(devicePath: string): Promise<SurfaceUSBInfinitton>;
    /**
     * Process the information from the GUI and what is saved in database
     */
    setConfig(config: Record<string, any>, force?: boolean): void;
    quit(): void;
    /**
     * Draw a button
     */
    draw(x: number, y: number, render: ImageResult): void;
    clearDeck(): void;
}
