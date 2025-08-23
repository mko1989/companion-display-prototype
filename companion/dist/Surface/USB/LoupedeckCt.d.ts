import { EventEmitter } from 'events';
import { LoupedeckDevice } from '@loupedeck/node';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
interface DisplayInfo {
    lcdCols: number;
    lcdRows: number;
    lcdXOffset: number;
    lcdYOffset: number;
}
interface ModelInfo {
    totalCols: number;
    totalRows: number;
    displays: Record<string, DisplayInfo>;
    encoders: Array<[x: number, y: number]>;
    buttons: Array<[x: number, y: number]>;
}
export declare class SurfaceUSBLoupedeckCt extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(devicePath: string, loupedeck: LoupedeckDevice, modelInfo: ModelInfo, serialNumber: string);
    /**
     * Open a loupedeck CT
     */
    static create(devicePath: string): Promise<SurfaceUSBLoupedeckCt>;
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
export {};
