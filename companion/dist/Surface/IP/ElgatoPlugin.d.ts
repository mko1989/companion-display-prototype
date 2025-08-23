import { EventEmitter } from 'events';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { ControlsController } from '../../Controls/Controller.js';
import type { IPageStore } from '../../Page/Store.js';
import type { ServiceElgatoPluginSocket } from '../../Service/ElgatoPlugin.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
export declare class SurfaceIPElgatoPlugin extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    _config: Record<string, any>;
    readonly socket: ServiceElgatoPluginSocket;
    constructor(controlsController: ControlsController, pageStore: IPageStore, devicePath: string, socket: ServiceElgatoPluginSocket);
    quit(): void;
    /**
     * Draw a button
     */
    draw(x: number, y: number, render: ImageResult): void;
    clearDeck(): void;
    /**
     * Process the information from the GUI and what is saved in database
     * @returns false when nothing happens
     */
    setConfig(config: Record<string, any>, _force?: boolean): void;
}
