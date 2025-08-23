import { SurfaceIPElgatoPlugin } from './IP/ElgatoPlugin.js';
import { SurfaceIPSatellite, SatelliteDeviceInfo } from './IP/Satellite.js';
import { SurfaceUSBElgatoStreamDeck } from './USB/ElgatoStreamDeck.js';
import { SurfaceIPVideohubPanel, VideohubPanelDeviceInfo } from './IP/VideohubPanel.js';
import type { ClientDevicesListItem, SurfaceConfig, SurfaceGroupConfig, SurfacePanelConfig, SurfacesUpdate } from '@companion-app/shared/Model/Surfaces.js';
import type { StreamDeckTcp } from '@elgato-stream-deck/tcp';
import type { ServiceElgatoPluginSocket } from '../Service/ElgatoPlugin.js';
import type { SurfaceHandlerDependencies } from './Types.js';
import { EventEmitter } from 'events';
import type { DataDatabase } from '../Data/Database.js';
import type { EmulatorListItem, EmulatorPageConfig } from '@companion-app/shared/Model/Emulator.js';
export interface SurfaceControllerEvents {
    surface_name: [surfaceId: string, name: string];
    surface_page: [surfaceId: string, pageId: string];
    surface_locked: [surfaceId: string, locked: boolean];
    'surface-add': [surfaceId: string];
    'surface-delete': [surfaceId: string];
    'surface-in-group': [surfaceId: string, groupId: string | null];
    group_name: [groupId: string, name: string];
    group_page: [groupId: string, pageId: string];
    'group-add': [groupId: string];
    'group-delete': [surfaceId: string];
}
export declare class SurfaceController extends EventEmitter<SurfaceControllerEvents> {
    #private;
    constructor(db: DataDatabase, handlerDependencies: SurfaceHandlerDependencies);
    /**
     * Trigger a rescan of connected devices
     */
    triggerRefreshDevices: () => Promise<string | undefined>;
    /**
     * Process an updated userconfig value and update as necessary.
     * @param key - the saved key
     * @param value - the saved value
     */
    updateUserConfig(key: string, value: boolean | number | string): void;
    triggerRefreshDevicesEvent: () => void;
    /**
     * Add an emulator
     * @param id base id of the emulator
     * @param name Name of the emulator, or undefined to use the default
     * @param skipUpdate Skip emitting an update to the devices list
     */
    addEmulator(id: string, name: string | undefined, skipUpdate?: boolean): void;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        outbound: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/Surfaces.js").OutboundSurfacesUpdate, void, any>;
                meta: object;
            }>;
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    type: "elgato";
                    address: string;
                    port?: number | undefined;
                    name?: string | undefined;
                };
                output: string;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    id: string;
                };
                output: void;
                meta: object;
            }>;
            setName: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    id: string;
                    name: string;
                };
                output: void;
                meta: object;
            }>;
            setEnabled: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    id: string;
                    enabled: boolean;
                };
                output: void;
                meta: object;
            }>;
        }>>;
        watchSurfaces: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<SurfacesUpdate[], void, any>;
            meta: object;
        }>;
        watchGroupConfig: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                groupId: string;
            };
            output: AsyncIterable<SurfaceGroupConfig | null, void, any>;
            meta: object;
        }>;
        watchSurfaceConfig: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                surfaceId: string;
            };
            output: AsyncIterable<SurfacePanelConfig | null, void, any>;
            meta: object;
        }>;
        rescanUsb: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: any;
            meta: object;
        }>;
        emulatorPageConfig: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<EmulatorPageConfig, void, any>;
            meta: object;
        }>;
        emulatorAdd: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                baseId: string;
                name?: string | undefined;
            };
            output: string;
            meta: object;
        }>;
        emulatorRemove: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                id: string;
            };
            output: boolean;
            meta: object;
        }>;
        emulatorList: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<EmulatorListItem[], void, any>;
            meta: object;
        }>;
        emulatorConfig: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                id: string;
            };
            output: AsyncIterable<import("@companion-app/shared/Model/Common.js").EmulatorConfig, void, any>;
            meta: object;
        }>;
        emulatorImages: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                id: string;
            };
            output: AsyncIterable<{
                images: import("@companion-app/shared/Model/Common.js").EmulatorImage[];
                clearCache: boolean;
            }, void, any>;
            meta: object;
        }>;
        emulatorPressed: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                id: string;
                column: number;
                row: number;
                pressed: boolean;
            };
            output: void;
            meta: object;
        }>;
        groupAdd: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                baseId: string;
                name: string;
            };
            output: string;
            meta: object;
        }>;
        groupRemove: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                groupId: string;
            };
            output: void;
            meta: object;
        }>;
        groupSetConfigKey: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                groupId: string;
                key: string;
                value: any;
            };
            output: string | undefined;
            meta: object;
        }>;
        surfaceSetGroup: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                surfaceId: string;
                groupId: string | null;
            };
            output: void;
            meta: object;
        }>;
        surfaceForget: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                surfaceId: string;
            };
            output: true | "device is active" | "device not found";
            meta: object;
        }>;
        surfaceOrGroupSetName: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                surfaceOrGroupId: string;
                name: string;
            };
            output: void;
            meta: object;
        }>;
        surfaceSetConfigKey: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                surfaceId: string;
                key: string;
                value: any;
            };
            output: string;
            meta: object;
        }>;
    }>>;
    /**
     * Get the config object for a surface
     * @returns Config object, or undefined
     */
    getDeviceConfig(surfaceId: string): SurfaceConfig | undefined;
    /**
     * Set the config object for a surface
     * @returns Already had config
     */
    setDeviceConfig(surfaceId: string, surfaceConfig: SurfaceConfig | undefined): boolean;
    getDevicesList(): ClientDevicesListItem[];
    reset(): Promise<void>;
    updateDevicesList(): void;
    addStreamdeckTcpDevice(streamdeck: StreamDeckTcp): Promise<SurfaceUSBElgatoStreamDeck>;
    /**
     * Add a satellite device
     */
    addSatelliteDevice(deviceInfo: SatelliteDeviceInfo): SurfaceIPSatellite;
    /**
     * Add a new videohub panel
     */
    addVideohubPanelDevice(deviceInfo: VideohubPanelDeviceInfo): SurfaceIPVideohubPanel;
    /**
     * Add the elgato plugin connection
     */
    addElgatoPluginDevice(devicePath: string, socket: ServiceElgatoPluginSocket): SurfaceIPElgatoPlugin;
    exportAll(): Record<number, SurfaceConfig>;
    exportAllGroups(): Record<number, SurfaceGroupConfig>;
    /**
     * Import a surface configuration
     */
    importSurfaces(surfaceGroups: Record<string, any>, surfaces: Record<string, any>): void;
    /**
     * Remove a surface
     */
    removeDevice(devicePath: string, purge?: boolean): void;
    quit(): void;
    /**
     * Find surfaceId by index
     */
    getDeviceIdFromIndex(index: number): string | undefined;
    /**
     * Perform page-up for a surface
     */
    devicePageUp(surfaceOrGroupId: string, looseIdMatching?: boolean): void;
    /**
     * Perform page-down for a surface
     */
    devicePageDown(surfaceOrGroupId: string, looseIdMatching?: boolean): void;
    /**
     * Set the page id for a surface
     * @param surfaceOrGroupId
     * @param pageId
     * @param looseIdMatching
     * @param defer Defer the drawing to the next tick
     */
    devicePageSet(surfaceOrGroupId: string, pageId: string, looseIdMatching?: boolean, defer?: boolean): void;
    /**
     * Get the page id of a surface
     */
    devicePageGet(surfaceOrGroupId: string, looseIdMatching?: boolean): string | undefined;
    /**
     * Get the startup page id of a surface
     */
    devicePageGetStartup(surfaceOrGroupId: string, looseIdMatching?: boolean): string | undefined;
    /**
     * Get the groupId for a surfaceId (or groupId)
     */
    getGroupIdFromDeviceId(surfaceOrGroupId: string, looseIdMatching?: boolean): string | undefined;
    /**
     * Is pin lock enabled
     */
    isPinLockEnabled(): boolean;
    /**
     * Propagate variable changes
     */
    onVariablesChanged(allChangedVariables: Set<string>): void;
    /**
     * Set the locked state of all surfaces
     * @param locked
     * @param forceUnlock Force all surfaces to be unlocked
     */
    setAllLocked(locked: boolean, forceUnlock?: boolean): void;
    /**
     * Set all surfaces as locked
     */
    setSurfaceOrGroupLocked(surfaceOrGroupId: string, locked: boolean, looseIdMatching?: boolean): void;
    /**
     * Set the brightness of a surface
     * @param surfaceId
     * @param brightness 0-100
     * @param looseIdMatching
     */
    setDeviceBrightness(surfaceId: string, brightness: number, looseIdMatching?: boolean): void;
    /**
     * Set the position offset of a surface
     * @param surfaceId
     * @param xOffset
     * @param yOffset
     * @param looseIdMatching
     */
    setDevicePosition(surfaceId: string, xOffset: number, yOffset: number, looseIdMatching?: boolean): void;
    /**
     * Adjust the position offset of a surface by a relative amount
     * @param surfaceId
     * @param xAdjustment
     * @param yAdjustment
     * @param looseIdMatching
     */
    adjustDevicePosition(surfaceId: string, xAdjustment: number, yAdjustment: number, looseIdMatching?: boolean): void;
}
