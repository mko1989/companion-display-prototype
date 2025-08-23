import { EventEmitter } from 'events';
import { Device, HIDAsync } from 'node-hid';
import { Logger } from '../../Log/Controller.js';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
export declare class SurfaceUSBMiraboxStreamDock extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    logger: Logger;
    config: Record<string, any>;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    constructor(devicePath: string, streamDock: StreamDock);
    /**
     * Open a Stream Dock
     */
    static create(devicePath: string): Promise<SurfaceUSBMiraboxStreamDock>;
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
/**
 * Class Definition for the Mirabox Stream Dock
 *
 */
declare class StreamDock extends EventEmitter {
    static models: {
        '293V3': {
            productName: string;
            pid: number;
            inputs: {
                type: string;
                id: number;
                row: number;
                column: number;
                name: string;
            }[];
            outputs: {
                type: string;
                id: number;
                row: number;
                column: number;
                name: string;
                resolutionx: number;
                resolutiony: number;
            }[];
        };
        'N4-1234': {
            productName: string;
            pid: number;
            inputs: {
                type: string;
                id: number;
                row: number;
                column: number;
                name: string;
            }[];
            outputs: {
                type: string;
                id: number;
                row: number;
                column: number;
                name: string;
                resolutionx: number;
                resolutiony: number;
            }[];
        };
        'N4-1245': {
            productName: string;
            pid: number;
            inputs: {
                type: string;
                id: number;
                row: number;
                column: number;
                name: string;
            }[];
            outputs: {
                type: string;
                id: number;
                row: number;
                column: number;
                name: string;
                resolutionx: number;
                resolutiony: number;
            }[];
        };
    };
    private static cmdPrefix;
    private static packetSize;
    private info;
    private device;
    private model;
    constructor(deviceInfo: Device, device: HIDAsync);
    /**
     * Sends a command to the device async
     *
     * The command will be packetized in packages of packetSize bytes. Smaller commands are zero-padded, larger commands are chunked. The packets might be written interrupted by other writes.
     * @param data the data to be sent
     * @param prefix optional prefix. If not set, the default prefix will be used
     */
    sendCmd(data: Buffer | Array<number>, prefix?: number[]): Promise<void>;
    /**
     * Sends a command to the device sync
     *
     * The command will be packetized in packages of packetSize bytes. Smaller commands are zero-padded, larger commands are chunked.
     * @param data the data to be sent
     * @param prefix optional prefix. If not set, the default prefix will be used
     */
    sendCmdSync(data: Buffer | Array<number>, prefix?: number[]): Promise<void>;
    /**
     * Sets the different layout variations of the stream dock N4
     * @param layout
     */
    setLayout(layout: '1234' | '1245'): void;
    get serialNumber(): string | undefined;
    get productName(): string;
    /**
     * The amount of columns found in the surface
     */
    get columns(): number;
    /**
     * The amount of rows found in the surface
     */
    get rows(): number;
    get outputs(): any[];
    writeRaw(data: Buffer | Array<number>): Promise<void>;
    wakeScreen(): Promise<void>;
    clearPanel(): Promise<void>;
    refresh(): Promise<void>;
    setBrightness(value: number): Promise<void>;
    setKeyImage(column: number, row: number, imageBuffer: Buffer): Promise<void>;
    clearKeyImage(keyId: number): Promise<void>;
    sendHeartbeat(): Promise<void>;
    close(): Promise<void>;
}
export {};
