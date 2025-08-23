import { EventEmitter } from 'events';
import { JPEGEncodeOptions, StreamDeck } from '@elgato-stream-deck/node';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { StreamDeckTcp } from '@elgato-stream-deck/tcp';
import type { ImageResult } from '../../Graphics/ImageResult.js';
export declare const StreamDeckJpegOptions: JPEGEncodeOptions;
export declare class SurfaceUSBElgatoStreamDeck extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(devicePath: string, streamDeck: StreamDeck | StreamDeckTcp);
    /**
     * Open a streamdeck
     */
    static create(devicePath: string): Promise<SurfaceUSBElgatoStreamDeck>;
    /**
     * Wrap a tcp streamdeck
     */
    static fromTcp(fakePath: string, streamdeck: StreamDeckTcp): Promise<SurfaceUSBElgatoStreamDeck>;
    checkForFirmwareUpdates(latestVersions0?: unknown): Promise<void>;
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
