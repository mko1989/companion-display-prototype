import { ServiceBase } from './Base.js';
import { WebSocket } from 'ws';
import { EventEmitter } from 'events';
import type { ImageResult } from '../Graphics/ImageResult.js';
import type { SurfaceController } from '../Surface/Controller.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import type { ServiceApi } from './ServiceApi.js';
/**
 * Class providing the Elgato Plugin service.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 1.3.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ServiceElgatoPlugin extends ServiceBase {
    #private;
    constructor(serviceApi: ServiceApi, surfaceController: SurfaceController, userconfig: DataUserConfig);
    onButtonDrawn(location: ControlLocation, render: ImageResult): void;
    /**
     * Close the socket before deleting it
     */
    protected close(): void;
    /**
     * Start the service if it is not already running
     */
    protected listen(): void;
}
export declare class ServiceElgatoPluginSocket extends EventEmitter {
    #private;
    readonly socket: WebSocket;
    id: string | undefined;
    readonly remoteAddress: string;
    readonly buttonListeners: Set<string>;
    /**
     *
     */
    supportsPng: boolean;
    /**
     * Whether the connected plugin supports using coordinates.
     * This also means that it will require explicit subscribing to each dynamic button
     */
    supportsCoordinates: boolean;
    /**
     * The current page number of the surface
     */
    currentPageId: string;
    constructor(socket: WebSocket, remoteAddress: string);
    fillImage(id: string | number, partial: Record<string, number | null>, render: ImageResult): void;
    /**
     * Package and send a command
     * @param command - the command
     * @param args - arguments for the command
     */
    apicommand(command: string, args: object): void;
    /**
     * Package and send a response
     * @param command - the command
     * @param args - arguments for the command
     */
    apireply(command: string, args: object): void;
    close(): void;
}
