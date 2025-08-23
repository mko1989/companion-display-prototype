import { EventEmitter } from 'events';
import VideohubServer from 'videohub-server';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
export interface VideohubPanelDeviceInfo {
    productName: string;
    path: string;
    remoteAddress: string;
    panelInfo: {
        buttonsColumns: number;
        buttonsRows: number;
    };
    serverId: string;
    server: VideohubServer;
}
export declare class SurfaceIPVideohubPanel extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    private readonly server;
    private readonly serverId;
    private readonly deviceId;
    private _config;
    constructor(deviceInfo: VideohubPanelDeviceInfo);
    quit(): void;
    /**
     * Draw a button
     */
    draw(_x: number, _y: number, _render: ImageResult): void;
    /**
     * Produce a click event
     */
    doButton(destination: number, button: number): void;
    clearDeck(): void;
    /**
     * Process the information from the GUI and what is saved in database
     * @returns false when nothing happens
     */
    setConfig(config: Record<string, any>, force?: boolean): void;
}
