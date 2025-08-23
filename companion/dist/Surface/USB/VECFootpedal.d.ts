import EventEmitter from 'events';
import vecFootpedal, { VecFootpedalDeviceInfo } from 'vec-footpedal';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
type XYValue = [x: number, y: number];
interface ModelInfo {
    totalCols: number;
    totalRows: number;
    buttons: XYValue[];
}
export declare class SurfaceUSBVECFootpedal extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(devicePath: string, device: typeof vecFootpedal, modelInfo: ModelInfo, deviceInfo: VecFootpedalDeviceInfo);
    /**
     * Open a VEC Footpedal
     */
    static create(devicePath: string): Promise<SurfaceUSBVECFootpedal>;
    /**
     * Process the information from the GUI and what is saved in database
     */
    setConfig(config: Record<string, any>, _force?: boolean): void;
    quit(): void;
    draw(): void;
    clearDeck(): void;
}
export {};
