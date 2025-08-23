import type { SurfaceHandler } from './Handler.js';
import type { SurfaceGroupConfig } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfaceController } from './Controller.js';
import type { IPageStore } from '../Page/Store.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { DataStoreTableView } from '../Data/StoreBase.js';
import EventEmitter from 'node:events';
import type { UpdateEvents } from './Types.js';
export declare class SurfaceGroup {
    #private;
    /**
     * The defaults config for a group
     */
    static readonly DefaultOptions: SurfaceGroupConfig;
    /**
     * Id of this group
     */
    readonly groupId: string;
    /**
     * The surfaces belonging to this group
     */
    surfaceHandlers: SurfaceHandler[];
    /**
     * Configuration of this surface group
     */
    groupConfig: SurfaceGroupConfig;
    constructor(surfaceController: SurfaceController, dbTable: DataStoreTableView<Record<string, SurfaceGroupConfig>>, pageStore: IPageStore, userconfig: DataUserConfig, updateEvents: EventEmitter<UpdateEvents>, groupId: string, soleHandler: SurfaceHandler | null, isLocked: boolean);
    /**
     * Stop anything processing this group, it is being marked as inactive
     */
    dispose(): void;
    /**
     * Delete this group from the config
     */
    forgetConfig(): void;
    /**
     * Check if this SurfaceGroup is an automatically generated group for a standalone surface
     */
    get isAutoGroup(): boolean;
    /**
     * Get the displayname of this surface group
     */
    get displayName(): string;
    /**
     * Add a surface to be run by this group
     */
    attachSurface(surfaceHandler: SurfaceHandler): void;
    /**
     * Detach a surface from this group
     */
    detachSurface(surfaceHandler: SurfaceHandler): void;
    /**
     * Perform page-down for this surface group
     */
    doPageDown(): void;
    /**
     * Set the current page of this surface group
     */
    setCurrentPage(newPageId: string, defer?: boolean): void;
    /**
     * Get the current page of this surface group
     */
    getCurrentPageId(): string;
    /**
     * Perform page-up for this surface group
     */
    doPageUp(): void;
    /**
     * Update the config for this SurfaceGroup
     * @param key Config field to change
     * @param value New value for the field
     */
    setGroupConfigValue(key: string, value: any): string | undefined;
    /**
     * Set the surface as locked
     */
    setLocked(locked: boolean): void;
    /**
     * Set the name of this surface group
     */
    setName(name: string): void;
}
