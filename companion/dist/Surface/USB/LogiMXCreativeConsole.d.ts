import { EventEmitter } from 'events';
import { MXCreativeConsole } from '@logitech-mx-creative-console/node';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
export declare class SurfaceUSBLogiMXConsole extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(devicePath: string, surface: MXCreativeConsole);
    /**
     * Open a streamdeck
     */
    static create(devicePath: string): Promise<SurfaceUSBLogiMXConsole>;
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
