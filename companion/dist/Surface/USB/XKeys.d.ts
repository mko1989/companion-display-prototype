import { EventEmitter } from 'events';
import { XKeys } from 'xkeys';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { LocalUSBDeviceOptions, SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
export declare class SurfaceUSBXKeys extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(devicePath: string, panel: XKeys, deviceId: string, _options: LocalUSBDeviceOptions);
    /**
     * Create an xkeys device
     */
    static create(devicePath: string, options: LocalUSBDeviceOptions): Promise<SurfaceUSBXKeys>;
    /**
     * Process the information from the GUI and what is saved in database
     */
    setConfig(config: Record<string, any>): void;
    /**
     * When quit is called, close the deck
     */
    quit(): void;
    /**
     * Draw a button
     */
    draw(x: number, y: number, render: ImageResult): void;
    clearDeck(): void;
}
