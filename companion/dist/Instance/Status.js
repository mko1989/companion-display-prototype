import { isEqual } from 'lodash-es';
// import LogController from '../Log/Controller.js'
import { EventEmitter } from 'events';
import { publicProcedure, router, toIterable } from '../UI/TRPC.js';
export class InstanceStatus extends EventEmitter {
    /**
     * The latest statuses object
     * levels: null = unknown, see updateInstanceStatus for possible values
     */
    #instanceStatuses = {};
    // readonly #logger = LogController.createLogger('Instance/Status')
    createTrpcRouter() {
        const self = this;
        const selfEvents = this;
        return router({
            watch: publicProcedure.subscription(async function* ({ signal }) {
                const changes = toIterable(selfEvents, 'uiChange', signal);
                yield { type: 'init', statuses: self.#instanceStatuses };
                for await (const [change] of changes) {
                    yield change;
                }
            }),
        });
    }
    /**
     * Update the status of a connection
     */
    updateInstanceStatus(connectionId, level, msg) {
        let category = 'warning';
        switch (level) {
            case null:
                category = null;
                break;
            case 'ok':
                category = 'good';
                break;
            case 'connecting':
                category = 'error';
                level = 'Connecting';
                break;
            case 'disconnected':
                category = 'error';
                level = 'Disconnected';
                break;
            case 'connection_failure':
                category = 'error';
                level = 'Connection Failure';
                break;
            case 'crashed':
                category = 'error';
                level = 'Crashed';
                break;
            case 'unknown_error':
                category = 'error';
                level = 'ERROR';
                break;
            case 'bad_config':
                category = 'warning';
                level = 'Bad Configuration';
                break;
            case 'unknown_warning':
                category = 'warning';
                level = 'Warning';
                break;
            case 'initializing':
                category = 'warning';
                level = 'Initializing';
                break;
            case 'authentication_failure':
                category = 'warning';
                level = 'Authentication Failure';
                break;
            case 'system':
                category = 'error';
                break;
            default:
                category = 'warning';
                break;
        }
        const oldStatusForConnection = this.#instanceStatuses[connectionId];
        const newStatusForConnection = {
            category: category,
            level: level,
            message: msg?.toString?.() ?? null,
        };
        this.#instanceStatuses[connectionId] = newStatusForConnection;
        if (!oldStatusForConnection || !isEqual(oldStatusForConnection, newStatusForConnection)) {
            this.emit('uiChange', {
                type: 'update',
                connectionId: connectionId,
                status: newStatusForConnection,
            });
            this.emit('status_change', this.#instanceStatuses);
        }
    }
    /**
     * Get the status of an instance
     */
    getConnectionStatus(connectionId) {
        return this.#instanceStatuses[connectionId];
    }
    /**
     * Forget the status of an instance
     */
    forgetConnectionStatus(connectionId) {
        delete this.#instanceStatuses[connectionId];
        this.emit('uiChange', {
            type: 'remove',
            connectionId: connectionId,
        });
        this.emit('status_change', this.#instanceStatuses);
    }
}
//# sourceMappingURL=Status.js.map