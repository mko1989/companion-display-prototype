import { EventEmitter } from 'events';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { EmulatorConfig, EmulatorImage } from '@companion-app/shared/Model/Common.js';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
export declare function EmulatorRoom(id: string): string;
export type EmulatorUpdateEvents = {
    emulatorConfig: [id: string, diff: EmulatorConfig];
    emulatorImages: [id: string, images: EmulatorImage[], clearCache: boolean];
};
export declare class SurfaceIPElgatoEmulator extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    readonly info: SurfacePanelInfo;
    constructor(events: Pick<EventEmitter<EmulatorUpdateEvents>, 'emit' | 'listenerCount'>, emulatorId: string);
    get gridSize(): GridSize;
    latestConfig(): EmulatorConfig;
    latestImages(): EmulatorImage[];
    getDefaultConfig(): EmulatorConfig;
    /**
     * Process the information from the GUI and what is saved in database
     */
    setConfig(config: EmulatorConfig, _force?: boolean): void;
    quit(): void;
    /**
     * Draw a button
     */
    draw(x: number, y: number, render: ImageResult): void;
    clearDeck(): void;
}
