import { InstanceDefinitions } from './Definitions.js';
import { ModuleHost } from './Host.js';
import { InstanceStatus } from './Status.js';
import { InstanceModules } from './Modules.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { VariablesController } from '../Variables/Controller.js';
import type { ClientEditConnectionConfig, ConnectionStatusEntry } from '@companion-app/shared/Model/Common.js';
import { ClientConnectionConfig, ClientConnectionsUpdate, ConnectionConfig, ConnectionUpdatePolicy } from '@companion-app/shared/Model/Connections.js';
import type { ModuleManifest } from '@companion-module/base';
import type { ExportInstanceFullv6, ExportInstanceMinimalv6 } from '@companion-app/shared/Model/ExportModel.js';
import { AddConnectionProps } from './ConnectionConfigStore.js';
import { EventEmitter } from 'events';
import { InstanceSharedUdpManager } from './SharedUdpManager.js';
import type { ServiceOscSender } from '../Service/OscSender.js';
import type { DataDatabase } from '../Data/Database.js';
import type { GraphicsController } from '../Graphics/Controller.js';
import express from 'express';
import { InstanceInstalledModulesManager } from './InstalledModulesManager.js';
import { ModuleStoreService } from './ModuleStore.js';
import type { AppInfo } from '../Registry.js';
import type { DataCache } from '../Data/Cache.js';
import { InstanceCollections } from './Collections.js';
type CreateConnectionData = {
    type: string;
    product?: string;
};
interface InstanceControllerEvents {
    connection_added: [connectionId?: string];
    connection_updated: [connectionId: string];
    connection_deleted: [connectionId: string];
    connection_collections_enabled: [];
    uiUpdate: [changes: ClientConnectionsUpdate[]];
    [id: `debugLog:${string}`]: [level: string, message: string];
}
export declare class InstanceController extends EventEmitter<InstanceControllerEvents> {
    #private;
    readonly definitions: InstanceDefinitions;
    readonly status: InstanceStatus;
    readonly moduleHost: ModuleHost;
    readonly modules: InstanceModules;
    readonly sharedUdpManager: InstanceSharedUdpManager;
    readonly modulesStore: ModuleStoreService;
    readonly userModulesManager: InstanceInstalledModulesManager;
    readonly connectionApiRouter: import("express-serve-static-core").Router;
    get collections(): InstanceCollections;
    constructor(appInfo: AppInfo, db: DataDatabase, cache: DataCache, apiRouter: express.Router, controls: ControlsController, graphics: GraphicsController, variables: VariablesController, oscSender: ServiceOscSender);
    getAllInstanceIds(): string[];
    /**
     * Handle an electron power event
     */
    powerStatusChange(event: string): void;
    /**
     * Initialise instances
     * @param extraModulePath - extra directory to search for modules
     */
    initInstances(extraModulePath: string): Promise<void>;
    reloadUsesOfModule(moduleId: string, versionId: string): Promise<void>;
    findActiveUsagesOfModule(moduleId: string, versionId?: string): {
        connectionIds: string[];
        labels: string[];
    };
    /**
     *
     */
    setInstanceLabelAndConfig(id: string, values: {
        label: string | null;
        config: unknown | null;
        secrets: unknown | null;
        updatePolicy: ConnectionUpdatePolicy | null;
        upgradeIndex: number | null;
    }, options?: {
        skipNotifyConnection?: boolean;
        patchSecrets?: boolean;
    }): void;
    /**
     * Add a new instance of a module with a predetermined label
     */
    addInstanceWithLabel(data: CreateConnectionData, labelBase: string, props: AddConnectionProps): [id: string, config: ConnectionConfig];
    getLabelForInstance(id: string): string | undefined;
    getIdForLabel(label: string): string | undefined;
    getManifestForInstance(id: string): ModuleManifest | undefined;
    enableDisableInstance(id: string, state: boolean): void;
    deleteInstance(id: string): Promise<void>;
    deleteAllInstances(deleteCollections: boolean): Promise<void>;
    /**
     * Get information for the metrics system about the current connections
     */
    getConnectionsMetrics(): Record<string, Record<string, number>>;
    /**
     * Stop/destroy all running instances
     */
    destroyAllInstances(): Promise<void>;
    /**
     * Inform clients of changes to the list of connections
     */
    broadcastChanges(connectionIds: string[]): void;
    /**
     *
     */
    exportInstance(instanceId: string, minimal?: boolean, clone?: boolean): ExportInstanceFullv6 | ExportInstanceMinimalv6 | undefined;
    exportAll(includeSecrets: boolean): Record<string, ConnectionConfig | undefined>;
    /**
     * Get the status of an instance
     */
    getConnectionStatus(connectionId: string): ConnectionStatusEntry | undefined;
    /**
     * Get the config object of an instance
     */
    getInstanceConfig(connectionId: string): ConnectionConfig | undefined;
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        collections: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionName: string;
                };
                output: string;
                meta: object;
            }>;
            setEnabled: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionId: string;
                    enabled: boolean;
                };
                output: void;
                meta: object;
            }>;
            watchQuery: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/Collections.js").CollectionBase<import("@companion-app/shared/Model/Connections.js").ConnectionCollectionData>[], void, any>;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionId: string;
                };
                output: void;
                meta: object;
            }>;
            setName: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionId: string;
                    collectionName: string;
                };
                output: void;
                meta: object;
            }>;
            reorder: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionId: string;
                    parentId: string | null;
                    dropIndex: number;
                };
                output: void;
                meta: object;
            }>;
        }>>;
        definitions: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            events: import("@trpc/server").TRPCQueryProcedure<{
                input: void;
                output: Record<string, import("@companion-app/shared/Model/Common.js").EventDefinition>;
                meta: object;
            }>;
            presets: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/Presets.js").UIPresetDefinitionUpdate, void, any>;
                meta: object;
            }>;
            actions: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/EntityDefinitionModel.js").EntityDefinitionUpdate, void, any>;
                meta: object;
            }>;
            feedbacks: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/EntityDefinitionModel.js").EntityDefinitionUpdate, void, any>;
                meta: object;
            }>;
        }>>;
        modules: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/ModuleInfo.js").ModuleInfoUpdate, void, any>;
                meta: object;
            }>;
            watchUpgradeToOther: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    moduleId: string;
                };
                output: AsyncIterable<import("@companion-app/shared/Model/ModuleInfo.js").ModuleUpgradeToOtherVersion[], void, any>;
                meta: object;
            }>;
        }>>;
        modulesManager: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            bundleUpload: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
                ctx: import("../UI/TRPC.js").TrpcContext;
                meta: object;
                errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
                transformer: false;
            }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
                watchProgress: import("@trpc/server").TRPCSubscriptionProcedure<{
                    input: {
                        sessionId: string;
                    };
                    output: AsyncIterable<number | null, void, any>;
                    meta: object;
                }>;
                start: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        name: string;
                        size: number;
                    };
                    output: string;
                    meta: object;
                }>;
                cancel: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        sessionId: string;
                    };
                    output: void;
                    meta: object;
                }>;
                uploadChunk: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        sessionId: string;
                        offset: number;
                        data: string;
                    };
                    output: number;
                    meta: object;
                }>;
                complete: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        sessionId: string;
                        expectedChecksum: string;
                    };
                    output: boolean;
                    meta: object;
                }>;
            }>>;
            installAllMissing: import("@trpc/server").TRPCMutationProcedure<{
                input: void;
                output: void;
                meta: object;
            }>;
            installModuleTar: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    tarBuffer: string;
                };
                output: string | null;
                meta: object;
            }>;
            installStoreModule: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    moduleId: string;
                    versionId: string;
                };
                output: string | null;
                meta: object;
            }>;
            uninstallModule: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    moduleId: string;
                    versionId: string;
                };
                output: string | null;
                meta: object;
            }>;
        }>>;
        modulesStore: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watchList: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/ModulesStore.js").ModuleStoreListCacheStore, void, any>;
                meta: object;
            }>;
            watchRefreshProgress: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<{
                    moduleId: string | null;
                    percent: number;
                }, void, any>;
                meta: object;
            }>;
            watchModuleInfo: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    moduleId: string;
                };
                output: AsyncIterable<import("@companion-app/shared/Model/ModulesStore.js").ModuleStoreModuleInfoStore | null, void, any>;
                meta: object;
            }>;
            refreshList: import("@trpc/server").TRPCMutationProcedure<{
                input: void;
                output: void;
                meta: object;
            }>;
            refreshModuleInfo: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    moduleId: string;
                };
                output: void;
                meta: object;
            }>;
        }>>;
        statuses: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/Common.js").ConnectionStatusUpdate, void, any>;
                meta: object;
            }>;
        }>>;
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<ClientConnectionsUpdate[], void, any>;
            meta: object;
        }>;
        add: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                module: {
                    type: string;
                    product?: string | undefined;
                };
                label: string;
                versionId: string;
            };
            output: string;
            meta: object;
        }>;
        delete: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                connectionId: string;
            };
            output: void;
            meta: object;
        }>;
        reorder: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                collectionId: string | null;
                connectionId: string;
                dropIndex: number;
            };
            output: void;
            meta: object;
        }>;
        setEnabled: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                connectionId: string;
                enabled: boolean;
            };
            output: void;
            meta: object;
        }>;
        edit: import("@trpc/server").TRPCQueryProcedure<{
            input: {
                connectionId: string;
            };
            output: ClientEditConnectionConfig | null;
            meta: object;
        }>;
        setLabelAndConfig: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                connectionId: string;
                label: string;
                config: Record<string, any>;
                secrets: Record<string, any>;
                updatePolicy: ConnectionUpdatePolicy;
            };
            output: "duplicate label" | "invalid label" | null;
            meta: object;
        }>;
        setLabelAndVersion: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                connectionId: string;
                label: string;
                versionId: string | null;
                updatePolicy: ConnectionUpdatePolicy | null;
            };
            output: "duplicate label" | "invalid label" | "no connection" | null;
            meta: object;
        }>;
        setModuleAndVersion: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                connectionId: string;
                moduleId: string;
                versionId: string | null;
            };
            output: "no connection" | null;
            meta: object;
        }>;
        debugLog: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                connectionId: string;
            };
            output: AsyncIterable<{
                level: string;
                message: string;
            }, void, any>;
            meta: object;
        }>;
    }>>;
    getClientJson(): Record<string, ClientConnectionConfig>;
}
export {};
