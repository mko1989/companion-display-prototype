import type { Registry } from '../Registry.js';
import type * as trpcExpress from '@trpc/server/adapters/express';
import type * as trpcWs from '@trpc/server/adapters/ws';
import { EventEmitter } from 'events';
import type { ExportFullv6, ExportPageModelv6 } from '@companion-app/shared/Model/ExportModel.js';
export interface TrpcContext {
    clientId: string;
    clientIp: string | undefined;
    pendingImport?: {
        object: ExportFullv6 | ExportPageModelv6;
        timeout: null;
    };
}
export declare const createTrpcExpressContext: ({ req, res: _res }: trpcExpress.CreateExpressContextOptions) => TrpcContext;
export declare const createTrpcWsContext: ({ req, res: _res }: trpcWs.CreateWSSContextFnOptions) => TrpcContext;
/**
 * Export reusable router and procedure helpers
 * that can be used throughout the router
 */
export declare const router: <TInput extends import("@trpc/server/unstable-core-do-not-import").CreateRouterOptions>(input: TInput) => import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
    ctx: TrpcContext;
    meta: object;
    errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
    transformer: false;
}, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<TInput>>;
export declare const publicProcedure: import("@trpc/server/unstable-core-do-not-import").ProcedureBuilder<TrpcContext, object, {}, typeof import("@trpc/server/unstable-core-do-not-import").unsetMarker, typeof import("@trpc/server/unstable-core-do-not-import").unsetMarker, typeof import("@trpc/server/unstable-core-do-not-import").unsetMarker, typeof import("@trpc/server/unstable-core-do-not-import").unsetMarker, false>;
/**
 * Create the root TRPC router
 * @param registry
 * @returns
 */
export declare function createTrpcRouter(registry: Registry): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
    ctx: TrpcContext;
    meta: object;
    errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
    transformer: false;
}, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
    appInfo: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        version: import("@trpc/server").TRPCQueryProcedure<{
            input: void;
            output: {
                appVersion: string;
                appBuild: string;
            };
            meta: object;
        }>;
        updateInfo: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<import("@companion-app/shared/Model/Common.js").AppUpdateInfo, void, any>;
            meta: object;
        }>;
    }>>;
    bonjour: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watchQuery: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                connectionId: string;
                queryId: string;
            };
            output: AsyncIterable<import("@companion-app/shared/Model/Common.js").ClientBonjourEvent, void, any>;
            meta: object;
        }>;
    }>>;
    actionRecorder: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        sessionList: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<Record<string, import("@companion-app/shared/Model/ActionRecorderModel.js").RecordSessionListInfo>, any, any>;
            meta: object;
        }>;
        session: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            abort: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                };
                output: void;
                meta: object;
            }>;
            discardActions: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                };
                output: void;
                meta: object;
            }>;
            setRecording: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                    isRunning: boolean;
                };
                output: void;
                meta: object;
            }>;
            setConnections: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                    connectionIds: string[];
                };
                output: void;
                meta: object;
            }>;
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    sessionId: string;
                };
                output: AsyncIterable<import("@companion-app/shared/Model/ActionRecorderModel.js").RecordSessionUpdate, void, any>;
                meta: object;
            }>;
            action: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
                ctx: TrpcContext;
                meta: object;
                errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
                transformer: false;
            }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
                delete: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        sessionId: string;
                        actionId: string;
                    };
                    output: void;
                    meta: object;
                }>;
                duplicate: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        sessionId: string;
                        actionId: string;
                    };
                    output: void;
                    meta: object;
                }>;
                setValue: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        sessionId: string;
                        actionId: string;
                        key: string;
                        value: any;
                    };
                    output: void;
                    meta: object;
                }>;
                reorder: import("@trpc/server").TRPCMutationProcedure<{
                    input: {
                        sessionId: string;
                        actionId: string;
                        newIndex: number;
                    };
                    output: void;
                    meta: object;
                }>;
            }>>;
            saveToControl: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    sessionId: string;
                    controlId: string;
                    stepId: string;
                    setId: number | "up" | "down" | "rotate_left" | "rotate_right";
                    mode: "replace" | "append";
                };
                output: void;
                meta: object;
            }>;
        }>>;
    }>>;
    surfaces: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        outbound: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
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
            output: AsyncIterable<import("@companion-app/shared/Model/Surfaces.js").SurfacesUpdate[], void, any>;
            meta: object;
        }>;
        watchGroupConfig: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                groupId: string;
            };
            output: AsyncIterable<import("@companion-app/shared/Model/Surfaces.js").SurfaceGroupConfig | null, void, any>;
            meta: object;
        }>;
        watchSurfaceConfig: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                surfaceId: string;
            };
            output: AsyncIterable<import("@companion-app/shared/Model/Surfaces.js").SurfacePanelConfig | null, void, any>;
            meta: object;
        }>;
        rescanUsb: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: any;
            meta: object;
        }>;
        emulatorPageConfig: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<import("@companion-app/shared/Model/Emulator.js").EmulatorPageConfig, void, any>;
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
            output: AsyncIterable<import("@companion-app/shared/Model/Emulator.js").EmulatorListItem[], void, any>;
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
    surfaceDiscovery: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        externalAddresses: import("@trpc/server").TRPCQueryProcedure<{
            input: void;
            output: import("@companion-app/shared/Model/Surfaces.js").CompanionExternalAddresses;
            meta: object;
        }>;
        setupSatellite: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                satelliteInfo: {
                    name: string;
                    addresses: string[];
                    port: number;
                };
                companionAddress: string;
            };
            output: "request failed" | null;
            meta: object;
        }>;
        watchForSurfaces: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<import("@companion-app/shared/Model/Surfaces.js").SurfacesDiscoveryUpdate, any, any>;
            meta: object;
        }>;
    }>>;
    controls: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watchControl: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                controlId: string;
            };
            output: AsyncIterable<import("@companion-app/shared/Model/Controls.js").UIControlUpdateConfig | import("@companion-app/shared/Model/Controls.js").UIControlUpdateRuntime | import("@companion-app/shared/Model/Controls.js").UIControlUpdateDestroy | {
                type: "init";
                config: any;
                runtime: Record<string, any>;
            }, void, any>;
            meta: object;
        }>;
        importPreset: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                connectionId: string;
                presetId: string;
                location: unknown;
            };
            output: string | null;
            meta: object;
        }>;
        resetControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                location: unknown;
                newType?: string | undefined;
            };
            output: void;
            meta: object;
        }>;
        moveControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                fromLocation: unknown;
                toLocation: unknown;
            };
            output: boolean;
            meta: object;
        }>;
        copyControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                fromLocation: unknown;
                toLocation: unknown;
            };
            output: boolean;
            meta: object;
        }>;
        swapControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                fromLocation: unknown;
                toLocation: unknown;
            };
            output: boolean;
            meta: object;
        }>;
        hotPressControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                location: unknown;
                direction: boolean;
                surfaceId: string;
            };
            output: void;
            meta: object;
        }>;
        hotRotateControl: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                location: unknown;
                direction: boolean;
                surfaceId: string;
            };
            output: void;
            meta: object;
        }>;
        setStyleFields: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                controlId: string;
                styleFields: Record<string, any>;
            };
            output: boolean;
            meta: object;
        }>;
        setOptionsField: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                controlId: string;
                key: string;
                value: any;
            };
            output: boolean;
            meta: object;
        }>;
        activeLearn: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/ActiveLearn.js").ActiveLearnUpdate, void, any>;
                meta: object;
            }>;
        }>>;
        triggers: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            collections: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
                ctx: TrpcContext;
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
                    output: AsyncIterable<import("@companion-app/shared/Model/Collections.js").CollectionBase<import("@companion-app/shared/Model/TriggerModel.js").TriggerCollectionData>[], void, any>;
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
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/TriggerModel.js").TriggersUpdate, any, any>;
                meta: object;
            }>;
            create: import("@trpc/server").TRPCMutationProcedure<{
                input: void;
                output: string;
                meta: object;
            }>;
            delete: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                };
                output: boolean;
                meta: object;
            }>;
            clone: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                };
                output: string | false;
                meta: object;
            }>;
            testActions: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                };
                output: boolean;
                meta: object;
            }>;
            reorder: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    collectionId: string | null;
                    controlId: string;
                    dropIndex: number;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
        events: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventType: string;
                };
                output: boolean;
                meta: object;
            }>;
            setEnabled: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventId: string;
                    enabled: boolean;
                };
                output: boolean;
                meta: object;
            }>;
            setHeadline: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventId: string;
                    headline: string;
                };
                output: boolean;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventId: string;
                };
                output: boolean;
                meta: object;
            }>;
            duplicate: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventId: string;
                };
                output: boolean;
                meta: object;
            }>;
            setOption: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    eventId: string;
                    key: string;
                    value: any;
                };
                output: boolean;
                meta: object;
            }>;
            reorder: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    oldIndex: number;
                    newIndex: number;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
        entities: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    ownerId: unknown;
                    connectionId: string;
                    entityType: import("@companion-app/shared/Model/EntityModel.js").EntityModelType;
                    entityDefinition: string;
                };
                output: string | null;
                meta: object;
            }>;
            learnOptions: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                };
                output: boolean;
                meta: object;
            }>;
            setEnabled: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    enabled: boolean;
                };
                output: boolean;
                meta: object;
            }>;
            setHeadline: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    headline: string;
                };
                output: boolean;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                };
                output: boolean;
                meta: object;
            }>;
            duplicate: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                };
                output: boolean;
                meta: object;
            }>;
            setOption: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    key: string;
                    value: any;
                };
                output: boolean;
                meta: object;
            }>;
            setConnection: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    connectionId: string;
                };
                output: boolean;
                meta: object;
            }>;
            setInverted: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    isInverted: boolean;
                };
                output: boolean;
                meta: object;
            }>;
            move: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    moveEntityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    moveEntityId: string;
                    newOwnerId: unknown;
                    newEntityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    newIndex: number;
                };
                output: boolean;
                meta: object;
            }>;
            setStyleSelection: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    selected: string[];
                };
                output: boolean;
                meta: object;
            }>;
            setStyleValue: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    key: string;
                    value: any;
                };
                output: boolean;
                meta: object;
            }>;
            setVariableName: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    name: string;
                };
                output: boolean;
                meta: object;
            }>;
            setVariableValue: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    entityLocation: "feedbacks" | "trigger_actions" | "local-variables" | {
                        stepId: string;
                        setId: unknown;
                    };
                    entityId: string;
                    value: any;
                };
                output: boolean;
                meta: object;
            }>;
            localVariableValues: import("@trpc/server").TRPCQueryProcedure<{
                input: {
                    controlId: string;
                };
                output: import("@companion-module/base").CompanionVariableValues;
                meta: object;
            }>;
        }>>;
        actionSets: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                };
                output: boolean;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                    setId: number;
                };
                output: boolean;
                meta: object;
            }>;
            rename: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                    oldSetId: number;
                    newSetId: number;
                };
                output: boolean;
                meta: object;
            }>;
            setRunWhileHeld: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                    setId: number;
                    runWhileHeld: boolean;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
        steps: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            add: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                };
                output: string | false;
                meta: object;
            }>;
            duplicate: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                };
                output: boolean;
                meta: object;
            }>;
            remove: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                };
                output: boolean;
                meta: object;
            }>;
            swap: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId1: string;
                    stepId2: string;
                };
                output: boolean;
                meta: object;
            }>;
            setCurrent: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                };
                output: boolean;
                meta: object;
            }>;
            rename: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    controlId: string;
                    stepId: string;
                    newName: string;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
    }>>;
    variables: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        definitions: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/Variables.js").VariableDefinitionUpdate, void, any>;
                meta: object;
            }>;
        }>>;
        values: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            connection: import("@trpc/server").TRPCQueryProcedure<{
                input: {
                    label: string;
                };
                output: Record<string, import("@companion-module/base").CompanionVariableValue | undefined> | undefined;
                meta: object;
            }>;
            subset: import("@trpc/server").TRPCQueryProcedure<{
                input: {
                    items: {
                        label: string;
                        name: string;
                    }[];
                };
                output: Record<string, any>;
                meta: object;
            }>;
        }>>;
    }>>;
    customVariables: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        collections: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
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
            watchQuery: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: void;
                output: AsyncIterable<import("@companion-app/shared/Model/Collections.js").CollectionBase<null>[], void, any>;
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
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<import("@companion-app/shared/Model/CustomVariableModel.js").CustomVariableUpdate[], void, any>;
            meta: object;
        }>;
        create: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
                defaultVal: string;
            };
            output: string | null;
            meta: object;
        }>;
        delete: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
            };
            output: void;
            meta: object;
        }>;
        setDefault: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
                value: any;
            };
            output: string | null;
            meta: object;
        }>;
        setCurrent: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
                value: any;
            };
            output: string | null;
            meta: object;
        }>;
        setDescription: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
                description: string;
            };
            output: string | null;
            meta: object;
        }>;
        setPersistence: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
                value: boolean;
            };
            output: string | null;
            meta: object;
        }>;
        reorder: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                collectionId: string | null;
                name: string;
                dropIndex: number;
            };
            output: void;
            meta: object;
        }>;
    }>>;
    pages: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<import("@companion-app/shared/Model/PageModel.js").PageModelChangesUpdate | {
                type: "init";
                order: string[];
                pages: {
                    [x: string]: import("@companion-app/shared/Model/PageModel.js").PageModel;
                };
            }, void, any>;
            meta: object;
        }>;
        setName: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                pageNumber: number;
                name: string;
            };
            output: void;
            meta: object;
        }>;
        remove: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                pageNumber: number;
            };
            output: "fail" | "ok";
            meta: object;
        }>;
        insert: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                asPageNumber: number;
                pageNames: string[];
            };
            output: string;
            meta: object;
        }>;
        clearPage: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                pageNumber: number;
            };
            output: string;
            meta: object;
        }>;
        move: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                pageId: string;
                pageNumber: number;
            };
            output: "fail" | "ok";
            meta: object;
        }>;
        recreateNav: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                pageNumber: number;
            };
            output: string;
            meta: object;
        }>;
    }>>;
    importExport: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        prepareImport: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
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
                output: [string | null, import("@companion-app/shared/Model/ImportExport.js").ClientImportObject | null];
                meta: object;
            }>;
        }>>;
        backupRules: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            runBackupNow: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    ruleId: string;
                };
                output: void;
                meta: object;
            }>;
            deleteBackupFile: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    ruleId: string;
                    filePath: string;
                };
                output: boolean;
                meta: object;
            }>;
            updateRuleField: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    ruleId: string;
                    field: string;
                    value: unknown;
                };
                output: boolean;
                meta: object;
            }>;
            createRule: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    name: string;
                };
                output: string;
                meta: object;
            }>;
            deleteRule: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    ruleId: string;
                };
                output: boolean;
                meta: object;
            }>;
            reorderRules: import("@trpc/server").TRPCMutationProcedure<{
                input: {
                    ruleId: string;
                    targetId: string;
                };
                output: boolean;
                meta: object;
            }>;
        }>>;
        importExportTaskStatus: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<"reset" | "import" | null, void, any>;
            meta: object;
        }>;
        abort: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        resetConfiguration: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                buttons: boolean;
                connections: boolean;
                surfaces: boolean;
                triggers: boolean;
                customVariables: boolean;
                userconfig: boolean;
            };
            output: "ok";
            meta: object;
        }>;
        controlPreview: import("@trpc/server").TRPCQueryProcedure<{
            input: {
                location: unknown;
            };
            output: string | null;
            meta: object;
        }>;
        importSinglePage: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                targetPage: number;
                sourcePage: number;
                connectionIdRemapping: Record<string, string | undefined>;
            };
            output: import("@companion-app/shared/Model/ImportExport.js").ConnectionRemappings;
            meta: object;
        }>;
        importTriggers: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                selectedTriggerIds: string[];
                connectionIdRemapping: Record<string, string | undefined>;
                replaceExisting: boolean;
            };
            output: import("@companion-app/shared/Model/ImportExport.js").ConnectionRemappings;
            meta: object;
        }>;
        importFull: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                config: {
                    buttons: boolean;
                    surfaces: boolean;
                    triggers: boolean;
                    customVariables: boolean;
                } | null;
                fullReset: boolean;
            };
            output: void;
            meta: object;
        }>;
    }>>;
    logs: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<import("@companion-app/shared/Model/LogLine.js").ClientLogUpdate, void, any>;
            meta: object;
        }>;
        clear: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
    }>>;
    userConfig: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        sslCertificateCreate: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        sslCertificateDelete: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        sslCertificateRenew: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        getConfig: import("@trpc/server").TRPCQueryProcedure<{
            input: void;
            output: import("@companion-app/shared/Model/UserConfigModel.js").UserConfigModel;
            meta: object;
        }>;
        watchConfig: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<{
                type: "init";
                config: import("@companion-app/shared/Model/UserConfigModel.js").UserConfigModel;
                key?: undefined;
                value?: undefined;
            } | {
                type: "key";
                key: keyof import("@companion-app/shared/Model/UserConfigModel.js").UserConfigModel;
                value: any;
                config?: undefined;
            }, void, any>;
            meta: object;
        }>;
        setConfigKey: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                key: "setup_wizard" | "page_direction_flipped" | "page_plusminus" | "remove_topbar" | "xkeys_enable" | "elgato_plugin_enable" | "usb_hotplug" | "loupedeck_enable" | "mirabox_streamdock_enable" | "contour_shuttle_enable" | "vec_footpedal_enable" | "blackmagic_controller_enable" | "mystrix_enable" | "logitech_mx_console_enable" | "pin_enable" | "link_lockouts" | "pin" | "pin_timeout" | "http_api_enabled" | "http_legacy_api_enabled" | "tcp_enabled" | "tcp_listen_port" | "tcp_legacy_api_enabled" | "udp_enabled" | "udp_listen_port" | "udp_legacy_api_enabled" | "osc_enabled" | "osc_listen_port" | "osc_legacy_api_enabled" | "rosstalk_enabled" | "emberplus_enabled" | "videohub_panel_enabled" | "artnet_enabled" | "artnet_universe" | "artnet_channel" | "https_enabled" | "https_port" | "https_cert_type" | "https_self_cn" | "https_self_expiry" | "https_self_cert" | "https_self_cert_created" | "https_self_cert_cn" | "https_self_cert_expiry" | "https_self_cert_private" | "https_self_cert_public" | "https_ext_private_key" | "https_ext_certificate" | "https_ext_chain" | "admin_lockout" | "admin_timeout" | "admin_password" | "gridSize" | "gridSizeInlineGrow" | "gridSizePromptGrow" | "installName" | "default_export_filename" | "discoveryEnabled" | "backups";
                value: any;
            };
            output: void;
            meta: object;
        }>;
        setConfigKeys: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                values: Record<string, any>;
            };
            output: void;
            meta: object;
        }>;
        resetConfigKey: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                key: "setup_wizard" | "page_direction_flipped" | "page_plusminus" | "remove_topbar" | "xkeys_enable" | "elgato_plugin_enable" | "usb_hotplug" | "loupedeck_enable" | "mirabox_streamdock_enable" | "contour_shuttle_enable" | "vec_footpedal_enable" | "blackmagic_controller_enable" | "mystrix_enable" | "logitech_mx_console_enable" | "pin_enable" | "link_lockouts" | "pin" | "pin_timeout" | "http_api_enabled" | "http_legacy_api_enabled" | "tcp_enabled" | "tcp_listen_port" | "tcp_legacy_api_enabled" | "udp_enabled" | "udp_listen_port" | "udp_legacy_api_enabled" | "osc_enabled" | "osc_listen_port" | "osc_legacy_api_enabled" | "rosstalk_enabled" | "emberplus_enabled" | "videohub_panel_enabled" | "artnet_enabled" | "artnet_universe" | "artnet_channel" | "https_enabled" | "https_port" | "https_cert_type" | "https_self_cn" | "https_self_expiry" | "https_self_cert" | "https_self_cert_created" | "https_self_cert_cn" | "https_self_cert_expiry" | "https_self_cert_private" | "https_self_cert_public" | "https_ext_private_key" | "https_ext_certificate" | "https_ext_chain" | "admin_lockout" | "admin_timeout" | "admin_password" | "gridSize" | "gridSizeInlineGrow" | "gridSizePromptGrow" | "installName" | "default_export_filename" | "discoveryEnabled" | "backups";
            };
            output: void;
            meta: object;
        }>;
    }>>;
    connections: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        collections: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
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
            ctx: TrpcContext;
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
            ctx: TrpcContext;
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
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            bundleUpload: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
                ctx: TrpcContext;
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
            ctx: TrpcContext;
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
            ctx: TrpcContext;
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
            output: AsyncIterable<import("@companion-app/shared/Model/Connections.js").ClientConnectionsUpdate[], void, any>;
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
            output: import("@companion-app/shared/Model/Common.js").ClientEditConnectionConfig | null;
            meta: object;
        }>;
        setLabelAndConfig: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                connectionId: string;
                label: string;
                config: Record<string, any>;
                secrets: Record<string, any>;
                updatePolicy: import("@companion-app/shared/Model/Connections.js").ConnectionUpdatePolicy;
            };
            output: "duplicate label" | "invalid label" | null;
            meta: object;
        }>;
        setLabelAndVersion: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                connectionId: string;
                label: string;
                versionId: string | null;
                updatePolicy: import("@companion-app/shared/Model/Connections.js").ConnectionUpdatePolicy | null;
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
    cloud: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watchState: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<import("../Cloud/Controller.js").CloudControllerState, void, any>;
            meta: object;
        }>;
        setCloudActive: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                active: boolean;
            };
            output: void;
            meta: object;
        }>;
        regenerateUUID: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        login: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                email: string;
                password: string;
            };
            output: void;
            meta: object;
        }>;
        logout: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        watchRegionState: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                regionId: string;
            };
            output: AsyncIterable<import("@companion-app/shared/Model/Cloud.js").CloudRegionState | null, void, any>;
            meta: object;
        }>;
        setRegionEnabled: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                regionId: string;
                enabled: boolean;
            };
            output: void;
            meta: object;
        }>;
    }>>;
    preview: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        graphics: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            location: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    location: unknown;
                };
                output: AsyncIterable<import("@companion-app/shared/Model/Common.js").WrappedImage, void, any>;
                meta: object;
            }>;
            controlId: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    controlId: string;
                };
                output: AsyncIterable<string | null, void, any>;
                meta: object;
            }>;
            preset: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    connectionId: string;
                    presetId: string;
                };
                output: AsyncIterable<string | null, void, any>;
                meta: object;
            }>;
            reference: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    controlId: string;
                    options: {
                        [x: string]: any;
                    };
                };
                output: AsyncIterable<string | null, void, any>;
                meta: object;
            }>;
        }>>;
        expressionStream: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: TrpcContext;
            meta: object;
            errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
            transformer: false;
        }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
            watchExpression: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    expression: string;
                    controlId: string | null;
                    isVariableString: boolean;
                    requiredType?: string | undefined;
                };
                output: AsyncIterable<import("@companion-app/shared/Expression/ExpressionResult.js").ExpressionStreamResult, void, any>;
                meta: object;
            }>;
        }>>;
    }>>;
    displays: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        list: import("@trpc/server").TRPCQueryProcedure<{
            input: void;
            output: import("@companion-app/shared/Model/Display.js").DisplaySummaryModel[];
            meta: object;
        }>;
        get: import("@trpc/server").TRPCQueryProcedure<{
            input: {
                id: string;
            };
            output: import("@companion-app/shared/Model/Display.js").DisplayModel | undefined;
            meta: object;
        }>;
        getByShareId: import("@trpc/server").TRPCQueryProcedure<{
            input: {
                shareId: string;
            };
            output: import("@companion-app/shared/Model/Display.js").DisplayModel | undefined;
            meta: object;
        }>;
        create: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name?: string | undefined;
            };
            output: string;
            meta: object;
        }>;
        update: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                model: {
                    id: string;
                    name: string;
                    isShared: boolean;
                    widgets: {
                        id: string;
                        type: string;
                        x: number;
                        y: number;
                        w: number;
                        h: number;
                        config: Record<string, unknown>;
                    }[];
                    description?: string | undefined;
                    shareId?: string | undefined;
                    theme?: string | undefined;
                    backgroundColor?: string | undefined;
                    viewport?: {
                        width?: number | undefined;
                        height?: number | undefined;
                    } | null | undefined;
                };
            };
            output: boolean;
            meta: object;
        }>;
        delete: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                id: string;
            };
            output: boolean;
            meta: object;
        }>;
        share: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                id: string;
                enable: boolean;
            };
            output: import("@companion-app/shared/Model/Display.js").DisplayModel | undefined;
            meta: object;
        }>;
    }>>;
}>>;
export type AppRouter = ReturnType<typeof createTrpcRouter>;
type TEventMap<TEmitter extends EventEmitter> = TEmitter extends EventEmitter<infer E> ? E : never;
export declare function toIterable<TEmitter extends EventEmitter, TKey extends string & keyof TEventMap<TEmitter>>(ee: TEmitter, key: TKey, signal: AbortSignal | undefined): NodeJS.AsyncIterator<TEventMap<TEmitter>[TKey]>;
export {};
