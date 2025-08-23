import { EventEmitter } from 'events';
import { BlackmagicController } from '@blackmagic-controller/node';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
import type { DrawButtonItem, LocalUSBDeviceOptions, SurfaceExecuteExpressionFn, SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
export declare class SurfaceUSBBlackmagicController extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(executeExpression: SurfaceExecuteExpressionFn, devicePath: string, blackmagicController: BlackmagicController);
    /**
     * Open a blackmagic controller
     */
    static create(devicePath: string, options: LocalUSBDeviceOptions): Promise<SurfaceUSBBlackmagicController>;
    /**
     * Process the information from the GUI and what is saved in database
     * @returns false when nothing happens
     */
    setConfig(config: Record<string, any>, _force?: boolean): void;
    quit(): void;
    clearDeck(): void;
    /**
     * Propagate variable changes
     */
    onVariablesChanged(allChangedVariables: Set<string>): void;
    /**
     * Draw multiple buttons
     */
    drawMany(renders: DrawButtonItem[]): void;
    /**
     * Draw a button
     */
    draw(x: number, y: number, image: ImageResult): void;
}
