import { EventEmitter } from 'events';
import type { SurfaceGroupConfig, GridSize, SurfaceConfig, SurfacePanelConfig } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfaceController } from './Controller.js';
import type { SurfaceHandlerDependencies, SurfacePanel, UpdateEvents } from './Types.js';
/**
 * Get the display name of a surface
 */
export declare function getSurfaceName(config: Record<string, any>, surfaceId: string): string;
interface SurfaceHandlerEvents {
    interaction: [];
    unlocked: [];
    configUpdated: [SurfaceConfig | undefined];
}
export declare class SurfaceHandler extends EventEmitter<SurfaceHandlerEvents> {
    #private;
    /**
     * Whether the surface is locked
     */
    get isLocked(): boolean;
    /**
     * Grid size of the panel
     */
    get panelGridSize(): GridSize;
    readonly panel: SurfacePanel;
    constructor(surfaceController: SurfaceController, deps: SurfaceHandlerDependencies, updateEvents: EventEmitter<UpdateEvents>, panel: SurfacePanel, surfaceConfig: SurfaceConfig);
    /**
     * Get the current groupId this surface belongs to
     */
    getGroupId(): string | null;
    /**
     * Set the current groupId of this surface
     */
    setGroupId(groupId: string | null): void;
    get surfaceId(): string;
    get displayName(): string;
    /**
     * Get the panel configuration
     */
    getPanelConfig(): SurfacePanelConfig;
    /**
     * Set the surface as locked
     */
    setLocked(locked: boolean, skipDraw?: boolean): void;
    /**
     * Set the brightness of the panel
     * @param brightness 0-100
     */
    setBrightness(brightness: number): void;
    /**
     * Set the position offset of the surface
     * @param xOffset
     * @param yOffset
     */
    setPosition(xOffset: number, yOffset: number): void;
    /**
     * Adjust the position offset of the surface by a relative amount
     * @param xAdjustment
     * @param yAdjustment
     */
    adjustPosition(xAdjustment: number, yAdjustment: number): void;
    /**
     * Reset the config of this surface to defaults
     */
    resetConfig(): void;
    /**
     * Get the 'SurfaceGroup' config for this surface, when run as an auto group
     */
    getGroupConfig(): SurfaceGroupConfig;
    /**
     * Get the full config blob for this surface
     */
    getFullConfig(): SurfaceConfig;
    /**
     * Set and save the 'SurfaceGroup' config for this surface, when run as an auto group
     */
    saveGroupConfig(groupConfig: SurfaceGroupConfig): void;
    /**
     * Update the panel configuration
     */
    setPanelConfig(newconfig: SurfacePanelConfig): void;
    /**
     * Set the name of the surface
     */
    setPanelName(newname: string): void;
    /**
     * Update to a new page number
     */
    storeNewDevicePage(newPageId: string, defer?: boolean): void;
    /**
     * Trigger a redraw of this surface
     */
    triggerRedraw(defer?: boolean): void;
    /**
     * Unload this surface handler
     * @param purge Purge the configuration
     */
    unload(purge?: boolean): void;
}
export {};
