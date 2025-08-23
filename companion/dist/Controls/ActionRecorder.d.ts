import { EventEmitter } from 'events';
import type { Registry } from '../Registry.js';
import type { RecordSessionInfo, RecordSessionListInfo, RecordSessionUpdate } from '@companion-app/shared/Model/ActionRecorderModel.js';
import type { ActionSetId } from '@companion-app/shared/Model/ActionModel.js';
export interface ActionRecorderEvents {
    sessions_changed: [sessionIds: string[]];
    action_recorder_is_running: [boolean];
}
/**
 * Class to handle recording of actions onto a control.
 *
 * Note: This code has been written to be halfway to supporting multiple concurrent recording sessions.
 * In places where it doesnt add any/much complexity, to make it more futureproof.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 3.0.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ActionRecorder extends EventEmitter<ActionRecorderEvents> {
    #private;
    constructor(registry: Registry);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        sessionList: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<Record<string, RecordSessionListInfo>, any, any>;
            meta: object;
        }>;
        session: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
            ctx: import("../UI/TRPC.js").TrpcContext;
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
            /**
             * Watch for session changes
             */
            watch: import("@trpc/server").TRPCSubscriptionProcedure<{
                input: {
                    sessionId: string;
                };
                output: AsyncIterable<RecordSessionUpdate, void, any>;
                meta: object;
            }>;
            action: import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
                ctx: import("../UI/TRPC.js").TrpcContext;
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
    /**
     * Commit any changes to interested clients.
     * Informs all clients about the 'list' of sessions, and any interested clients about specified sessions
     * @param sessionIds any sessions that have changed and should be diffed
     */
    private commitChanges;
    /**
     * Destroy the recorder session, and create a fresh one
     * Note: this discards any actions that havent yet been added to a control
     */
    destroySession(preserveConnections?: boolean): void;
    /**
     * Discard all the actions currently held in the recording session
     */
    discardActions(): void;
    getSession(): RecordSessionInfo;
    /**
     * An connection has just started/stopped, make sure it is aware if it should be recording
     * @param connectionId
     * @param running Whether it is now running
     */
    connectionAvailabilityChange(connectionId: string, running: boolean): void;
    /**
     * Add an action received from a connection to the session
     */
    receiveAction(connectionId: string, actionId: string, options: Record<string, any>, delay: number, uniquenessId: string | undefined): void;
    /**
     * Save the recorded actions to a control
     */
    saveToControlId(controlId: string, stepId: string, setId: ActionSetId, mode: 'replace' | 'append'): void;
    /**
     * Set the current session as recording
     */
    setRecording(isRunning: boolean): void;
    /**
     * Set the current connections being recorded from
     */
    setSelectedConnectionIds(connectionIds0: string[]): void;
}
