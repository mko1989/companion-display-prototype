import { EventEmitter } from 'events';
import { LoupedeckDevice } from '@loupedeck/node';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import { ImageResult } from '../../Graphics/ImageResult.js';
interface ModelInfo {
    totalCols: number;
    totalRows: number;
    lcdCols: number;
    lcdRows: number;
    lcdXOffset: number;
    lcdAsButtons: boolean;
    encoders: Array<[x: number, y: number]>;
    buttons: Array<[x: number, y: number]>;
}
export declare class SurfaceUSBLoupedeckLive extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(devicePath: string, loupedeck: LoupedeckDevice, modelInfo: ModelInfo, serialNumber: string);
    /**
     * Open a loupedeck
     */
    static create(devicePath: string): Promise<SurfaceUSBLoupedeckLive>;
    /**
     * Process the information from the GUI and what is saved in database
     * @returns false when nothing happens
     */
    setConfig(config: Record<string, any>, force?: boolean): void;
    quit(): void;
    /**
     * Draw a button
     */
    draw(x: number, y: number, render: ImageResult): void;
    clearDeck(): void;
}
export {};
