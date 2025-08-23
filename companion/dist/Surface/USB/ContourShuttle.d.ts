import EventEmitter from 'events';
import { Shuttle } from 'shuttle-node';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
interface ShuttleModelInfo {
    totalCols: number;
    totalRows: number;
    jog: [number, number];
    shuttle: [number, number];
    buttons: [number, number][];
}
export declare class SurfaceUSBContourShuttle extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    private readonly contourShuttle;
    private readonly modelInfo;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    private static devices;
    private static makeDeviceId;
    constructor(devicePath: string, contourShuttle: Shuttle, modelInfo: ShuttleModelInfo);
    /**
     * Open a countour shuttle
     */
    static create(devicePath: string): Promise<SurfaceUSBContourShuttle>;
    /**
     * Process the information from the GUI and what is saved in database
     * @returns false when nothing happens
     */
    setConfig(config: Record<string, any>, _force?: boolean): void;
    quit(): void;
    draw(): void;
    clearDeck(): void;
}
export {};
