import { EventEmitter } from 'events';
import type { CompanionVariableValue } from '@companion-module/base';
import type { GridSize } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfaceExecuteExpressionFn, SurfacePanel, SurfacePanelEvents, SurfacePanelInfo } from '../Types.js';
import type { ImageResult } from '../../Graphics/ImageResult.js';
import type { SatelliteSocketWrapper } from '../../Service/SatelliteApi.js';
export interface SatelliteDeviceInfo {
    deviceId: string;
    productName: string;
    path: string;
    socket: SatelliteSocketWrapper;
    gridSize: GridSize;
    supportsBrightness: boolean;
    streamBitmapSize: number | null;
    streamColors: string | boolean;
    streamText: boolean;
    streamTextStyle: boolean;
    transferVariables: SatelliteTransferableValue[];
    supportsLockedState: boolean;
}
export interface SatelliteTransferableValue {
    id: string;
    type: 'input' | 'output';
    name: string;
    description: string | undefined;
}
export declare class SurfaceIPSatellite extends EventEmitter<SurfacePanelEvents> implements SurfacePanel {
    #private;
    readonly info: SurfacePanelInfo;
    readonly gridSize: GridSize;
    readonly deviceId: string;
    readonly socket: SatelliteSocketWrapper;
    constructor(deviceInfo: SatelliteDeviceInfo, executeExpression: SurfaceExecuteExpressionFn);
    setLocked: SurfacePanel['setLocked'];
    quit(): void;
    /**
     * parses a received key parameter
     * @param key either as key number in legacy format starting at 0 or in row/column format starting at 0/0 top left
     * @returns local key position in [x,y] format or null if input is not valid
     */
    parseKeyParam(key: string): [x: number, y: number] | null;
    /**
     * Draw a button
     */
    draw(x: number, y: number, render: ImageResult): void;
    /**
     * Produce a click event
     */
    doButton(column: number, row: number, state: boolean): void;
    doPincodeKey(pincodeKey: number): void;
    /**
     * Produce a rotation event
     */
    doRotate(column: number, row: number, direction: boolean): void;
    /**
     * Set the value of a variable from this surface
     */
    setVariableValue(variableName: string, variableValue: CompanionVariableValue): void;
    clearDeck(): void;
    /**
     * Propagate variable changes
     */
    onVariablesChanged(allChangedVariables: Set<string>): void;
    /**
     * Process the information from the GUI and what is saved in database
     * @returns false when nothing happens
     */
    setConfig(config: Record<string, any>, force?: boolean): void;
}
