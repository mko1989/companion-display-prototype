import LogController from '../Log/Controller.js';
import PQueue from 'p-queue';
import { nanoid } from 'nanoid';
import path from 'path';
import { SocketEventsHandler } from './Wrapper.js';
import fs from 'fs-extra';
import ejson from 'ejson';
import os from 'os';
import { getNodeJsPath, getNodeJsPermissionArguments } from './NodePath.js';
import { RespawnMonitor } from '@companion-app/shared/Respawn.js';
import { isModuleApiVersionCompatible } from '@companion-app/shared/ModuleApiVersionCheck.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
/**
 * A backoff sleep strategy
 * @returns ms to sleep
 */
function sleepStrategy(i) {
    const low = 3;
    const min = 1000;
    const max = 60 * 1000;
    if (i < low) {
        return min;
    }
    else {
        return Math.min(Math.pow(2, i - low) * 1000, max);
    }
}
export class ModuleHost {
    #logger = LogController.createLogger('Instance/ModuleHost');
    #deps;
    #modules;
    #connectionConfigStore;
    /**
     * Queue for starting connections, to limit how many can be starting concurrently
     */
    #startQueue;
    #children;
    constructor(deps, modules, connectionConfigStore) {
        this.#deps = deps;
        this.#modules = modules;
        this.#connectionConfigStore = connectionConfigStore;
        const cpuCount = os.cpus().length; // An approximation
        this.#startQueue = new PQueue({ concurrency: Math.max(cpuCount - 1, 1) });
        this.#children = new Map();
    }
    /**
     * Bind events/initialise a connected child process
     */
    #listenToModuleSocket(child, startupCompleted, startupFailed) {
        const forceRestart = () => {
            // Force restart the connection, as it failed to initialise and will be broken
            child.restartCount++;
            child.monitor?.off('exit', forceRestart);
            child.monitor?.off('message', initHandler);
            // Report the failure
            startupFailed(new Error('Restart forced'));
            const sleepDuration = sleepStrategy(child.restartCount);
            if (!child.crashed && child.targetState) {
                child.crashed = setTimeout(() => {
                    // Restart after a short sleep
                    this.queueUpdateConnectionState(child.connectionId, child.targetState, true);
                }, sleepDuration);
            }
            // Stop it now
            child.monitor?.stop();
            child.handler?.cleanup();
            delete child.handler;
        };
        const initHandler = (msg0) => {
            const msg = msg0;
            if (msg.direction === 'call' && msg.name === 'register' && msg.callbackId && msg.payload) {
                const { apiVersion, connectionId, verificationToken } = ejson.parse(msg.payload);
                if (!child.skipApiVersionCheck && !isModuleApiVersionCompatible(apiVersion)) {
                    this.#logger.debug(`Got register for unsupported api version "${apiVersion}" connectionId: "${connectionId}"`);
                    this.#deps.debugLogLine(child.connectionId, 'error', `Got register for unsupported api version "${apiVersion}"`);
                    forceRestart();
                    return;
                }
                if (child.authToken !== verificationToken) {
                    this.#logger.debug(`Got register with bad auth token for connectionId: "${connectionId}"`);
                    forceRestart();
                    return;
                }
                if (child.crashed) {
                    // Clear existing restart timer
                    clearTimeout(child.crashed);
                    delete child.crashed;
                }
                if (!child.monitor || !child.monitor.child) {
                    this.#logger.debug(`Got register with child not initialised: "${connectionId}"`);
                    forceRestart();
                    return;
                }
                // Bind the event listeners
                child.handler = new SocketEventsHandler(this.#deps, child.monitor, connectionId, apiVersion);
                // Register successful
                // child.doWorkTask = registerResult.doWorkTask
                this.#logger.debug(`Registered module client "${connectionId}"`);
                // TODO module-lib - can we get this in a cleaner way?
                const config = this.#connectionConfigStore.getConfigForId(child.connectionId);
                if (!config) {
                    this.#logger.verbose(`Missing config for instance "${connectionId}"`);
                    forceRestart();
                    return;
                }
                // const moduleInfo = this.registry.instance.modules.known_modules[config.instance_type]
                // if (!moduleInfo) {
                // 	this.#logger.verbose(`Missing manifest for instance "${connectionId}"`)
                // 	forceRestart()
                // 	return
                // }
                // report success
                child.monitor.child.send({
                    direction: 'response',
                    callbackId: msg.callbackId,
                    success: true,
                    payload: ejson.stringify({}),
                });
                // TODO module-lib - start pings
                // Init module
                this.#deps.instanceStatus.updateInstanceStatus(connectionId, 'initializing', null);
                child.handler
                    .init(config)
                    .then(() => {
                    child.restartCount = 0;
                    child.monitor?.off('message', initHandler);
                    startupCompleted();
                    // mark child as ready to receive
                    child.isReady = true;
                    // Inform action recorder
                    this.#deps.controls.actionRecorder.connectionAvailabilityChange(connectionId, true);
                })
                    .catch((e) => {
                    this.#logger.warn(`Instance "${config.label || child.connectionId}" failed to init: ${e} ${e?.stack}`);
                    this.#deps.debugLogLine(child.connectionId, 'error', `Failed to init: ${e} ${e?.stack}`);
                    forceRestart();
                });
            }
        };
        child.monitor?.on('message', initHandler);
        child.monitor?.on('exit', forceRestart);
    }
    /**
     * Get a handle to an active instance
     */
    getChild(connectionId, allowInitialising) {
        const child = this.#children.get(connectionId);
        if (child && (child.isReady || allowInitialising)) {
            return child.handler;
        }
        else {
            return undefined;
        }
    }
    /**
     * Resend feedbacks to all active instances.
     * This will trigger a subscribe call for each feedback
     */
    resubscribeAllFeedbacks() {
        for (const child of this.#children.values()) {
            if (child.handler && child.isReady) {
                child.handler.sendAllFeedbackInstances().catch((e) => {
                    this.#logger.warn(`sendAllFeedbackInstances failed for "${child.connectionId}": ${e}`);
                });
            }
        }
    }
    /**
     * Send a list of changed variables to all active instances.
     * This will trigger feedbacks using variables to be rechecked
     */
    onVariablesChanged(all_changed_variables_set) {
        const changedVariableIds = Array.from(all_changed_variables_set);
        for (const child of this.#children.values()) {
            if (child.handler && child.isReady) {
                child.handler.sendVariablesChanged(all_changed_variables_set, changedVariableIds).catch((e) => {
                    this.#logger.warn(`sendVariablesChanged failed for "${child.connectionId}": ${e}`);
                });
            }
        }
    }
    /**
     * Stop all running instances
     */
    async queueStopAllConnections() {
        for (const connectionId of this.#children.keys()) {
            this.queueUpdateConnectionState(connectionId, null, true);
        }
        // This is not efficient, but this is only used for shutdown, so it doesn't matter
        for (let i = 0; i < 20; i++) {
            const runningChildren = Array.from(this.#children.values()).filter((c) => !!c.monitor);
            if (runningChildren.length === 0) {
                // No more children running
                break;
            }
            // Wait a bit for the children to stop
            await new Promise((resolve) => setTimeout(resolve, 100));
        }
    }
    /**
     * Stop an instance running
     * @param connectionId
     * @param allowDeleteIfEmpty delete the work-queue if it has no further jobs
     */
    async #doStopConnectionInner(connectionId, allowDeleteIfEmpty) {
        const child = this.#children.get(connectionId);
        if (child) {
            // Ensure a new child cant register
            delete child.authToken;
            child.isReady = false;
            if (child.crashed) {
                clearTimeout(child.crashed);
                delete child.crashed;
            }
            if (child.handler) {
                // Perform cleanup of the module and event listeners
                try {
                    await child.handler.destroy();
                }
                catch (e) {
                    console.error(`Destroy failed: ${e}`);
                }
            }
            if (child.monitor) {
                // Stop the child process
                const monitor = child.monitor;
                await new Promise((resolve) => monitor.stop(resolve));
            }
            if (allowDeleteIfEmpty && child.lifeCycleQueue.size === 0) {
                // Delete the queue now that it is empty
                this.#children.delete(connectionId);
            }
            // mark connection as disabled
            this.#deps.instanceStatus.updateInstanceStatus(connectionId, null, 'Disabled');
            // Cleanup any artifacts
            this.#cleanupStoppedConnection(connectionId, child.lastLabel);
        }
    }
    /**
     * Update the logger label for a child process
     */
    updateChildLabel(connectionId, label) {
        const child = this.#children.get(connectionId);
        if (child) {
            child.lastLabel = label;
            child.logger = LogController.createLogger(`Instance/${label}`);
        }
    }
    /**
     * Start or restart an instance process
     */
    queueUpdateConnectionState(connectionId, targetState, forceRestart) {
        let baseChild = this.#children.get(connectionId);
        if (!baseChild) {
            if (!targetState) {
                // Connection is not running, nothing to do
                return;
            }
            // Create a new child entry
            baseChild = {
                connectionId: connectionId,
                lifeCycleQueue: new PQueue({ concurrency: 1 }),
                logger: LogController.createLogger(`Instance/${targetState.label}`),
                restartCount: 0,
                isReady: false,
                targetState: targetState,
                lastLabel: targetState.label,
            };
            this.#children.set(connectionId, baseChild);
            this.#deps.instanceStatus.updateInstanceStatus(connectionId, null, 'Starting');
            forceRestart = true; // Force restart if it is a new connection
        }
        if (!forceRestart && baseChild.targetState && targetState) {
            // If the target state is the same, then don't do anything
            if (baseChild.targetState.moduleId === targetState.moduleId &&
                baseChild.targetState.moduleVersionId === targetState.moduleVersionId &&
                baseChild.targetState.label === targetState.label) {
                this.#logger.debug(`Connection "${connectionId}" already in target state, not restarting`);
                return;
            }
        }
        baseChild.targetState = targetState;
        if (targetState)
            baseChild.lastLabel = targetState.label;
        if (baseChild.lifeCycleQueue.size > 0) {
            // Already a change waiting to be processed, so don't do anything
            return;
        }
        // Queue the work
        baseChild.lifeCycleQueue
            .add(async () => {
            await this.#queueRestartConnectionInner(connectionId, baseChild).catch((e) => {
                this.#logger.error(`Unhandled error restarting connection: ${e}`);
            });
        })
            .catch((e) => {
            this.#logger.error(`Configured instance "${connectionId}" failed to start: `, e);
        });
    }
    async #queueRestartConnectionInner(connectionId, baseChild) {
        // No target state, so stop the connection
        if (!baseChild.targetState) {
            this.#logger.debug(`Stopping connection: "${connectionId}"`);
            await this.#doStopConnectionInner(connectionId, true);
            return;
        }
        // Run the start in a separate queue, to limit the concurrency
        await this.#startQueue.add(async () => {
            // If the target state is null, then a stop must be queued now, so don't try to start it
            if (!baseChild.targetState) {
                this.#logger.debug(`No target state for connection: "${connectionId}", not starting`);
                return;
            }
            this.#logger.info(`Starting connection: "${baseChild.targetState.label}" (${connectionId})`);
            // stop any existing child process
            await this.#doStopConnectionInner(connectionId, false);
            const moduleInfo = this.#modules.getModuleManifest(baseChild.targetState.moduleId, baseChild.targetState.moduleVersionId);
            if (!moduleInfo) {
                this.#logger.error(`Configured instance "${baseChild.targetState.moduleId}" could not be loaded, unknown module`);
                if (this.#modules.hasModule(baseChild.targetState.moduleId)) {
                    this.#deps.instanceStatus.updateInstanceStatus(connectionId, 'system', 'Unknown module version');
                }
                else {
                    this.#deps.instanceStatus.updateInstanceStatus(connectionId, 'system', 'Unknown module');
                }
                return;
            }
            if (moduleInfo.manifest.runtime.api !== 'nodejs-ipc') {
                this.#logger.error(`Only nodejs-ipc api is supported currently: "${connectionId}"`);
                return;
            }
            const nodePath = await getNodeJsPath(moduleInfo.manifest.runtime.type);
            if (!nodePath) {
                this.#logger.error(`Runtime "${moduleInfo.manifest.runtime.type}" is not supported in this version of Companion: "${connectionId}"`);
                return;
            }
            // Determine the module api version
            let moduleApiVersion = moduleInfo.manifest.runtime.apiVersion;
            if (!moduleInfo.isPackaged) {
                // When not packaged, lookup the version from the library itself
                try {
                    const moduleLibPackagePath = require.resolve('@companion-module/base/package.json', {
                        paths: [moduleInfo.basePath],
                    });
                    const moduleLibPackage = require(moduleLibPackagePath);
                    moduleApiVersion = moduleLibPackage.version;
                }
                catch (e) {
                    this.#logger.error(`Failed to get module api version: "${connectionId}" ${e}`);
                    return;
                }
            }
            if (!isModuleApiVersionCompatible(moduleApiVersion)) {
                this.#logger.error(`Module Api version is too new/old: "${connectionId}" ${moduleApiVersion}`);
                return;
            }
            const child = this.#children.get(connectionId);
            if (!child) {
                this.#logger.verbose(`Lost tracking object for connection: "${connectionId}"`);
                return;
            }
            child.authToken = nanoid();
            child.skipApiVersionCheck = !moduleInfo.isPackaged;
            const jsPath = path.join('companion', moduleInfo.manifest.runtime.entrypoint.replace(/\\/g, '/'));
            const jsFullPath = path.normalize(path.join(moduleInfo.basePath, jsPath));
            if (!(await fs.pathExists(jsFullPath))) {
                this.#logger.error(`Module entrypoint "${jsFullPath}" does not exist`);
                return;
            }
            // Allow running node with `--inspect`
            let inspectPort = undefined;
            if (!moduleInfo.isPackaged) {
                try {
                    const inspectFilePath = path.join(moduleInfo.basePath, 'DEBUG-INSPECT');
                    const inspectFileStr = await fs.readFile(inspectFilePath);
                    const inspectPortTmp = Number(inspectFileStr.toString().trim());
                    if (!isNaN(inspectPortTmp))
                        inspectPort = inspectPortTmp;
                }
                catch (_e) {
                    // Ignore
                }
            }
            const cmd = [
                nodePath,
                ...getNodeJsPermissionArguments(moduleInfo.manifest, moduleApiVersion, moduleInfo.basePath),
                inspectPort !== undefined ? `--inspect=${inspectPort}` : undefined,
                jsPath,
            ].filter((v) => !!v);
            this.#logger.silly(`Connection "${baseChild.targetState.label}" command: ${JSON.stringify(cmd)}`);
            const monitor = new RespawnMonitor(cmd, {
                // name: `Connection "${config.label}"(${connectionId})`,
                env: {
                    CONNECTION_ID: connectionId,
                    VERIFICATION_TOKEN: child.authToken,
                    MODULE_MANIFEST: 'companion/manifest.json',
                },
                maxRestarts: -1,
                kill: 5000,
                cwd: moduleInfo.basePath,
                fork: false,
                stdio: ['pipe', 'pipe', 'pipe', 'ipc'],
            });
            this.#deps.debugLogLine(connectionId, 'system', `** Starting Connection from "${path.join(moduleInfo.basePath, jsPath)}" **`);
            monitor.on('start', () => {
                child.isReady = false;
                child.handler?.cleanup();
                child.logger.info(`Connection started process ${monitor.child?.pid}`);
                this.#deps.debugLogLine(connectionId, 'system', '** Connection started **');
            });
            monitor.on('stop', () => {
                child.isReady = false;
                child.handler?.cleanup();
                this.#deps.instanceStatus.updateInstanceStatus(connectionId, child.crashed ? 'crashed' : null, child.crashed ? '' : 'Stopped');
                child.logger.debug(`Connection stopped`);
                this.#deps.debugLogLine(connectionId, 'system', '** Connection stopped **');
                this.#deps.controls.actionRecorder.connectionAvailabilityChange(connectionId, false);
                // Cleanup any artifacts
                this.#cleanupStoppedConnection(connectionId, child.lastLabel);
            });
            monitor.on('crash', () => {
                child.isReady = false;
                child.handler?.cleanup();
                this.#deps.instanceStatus.updateInstanceStatus(connectionId, null, 'Crashed');
                child.logger.debug(`Connection crashed`);
                this.#deps.debugLogLine(connectionId, 'system', '** Connection crashed **');
                // Cleanup any artifacts
                this.#cleanupStoppedConnection(connectionId, child.lastLabel);
            });
            monitor.on('stdout', (data) => {
                if (moduleInfo.versionId === 'dev') {
                    // Only show stdout for modules which are being developed
                    child.logger.verbose(`stdout: ${data.toString()}`);
                }
                this.#deps.debugLogLine(connectionId, 'console', data.toString());
            });
            monitor.on('stderr', (data) => {
                child.logger.verbose(`stderr: ${data.toString()}`);
                this.#deps.debugLogLine(connectionId, 'error', data.toString());
            });
            child.monitor = monitor;
            const initialisedPromise = new Promise((resolve, reject) => {
                this.#listenToModuleSocket(child, resolve, reject);
            });
            // Start the child
            child.monitor.start();
            // Wait for init to complete, or fail
            await initialisedPromise;
            // Sleep for a tick
            await new Promise((resolve) => setImmediate(resolve));
            // TODO module-lib - timeout for first contact
        });
    }
    #cleanupStoppedConnection(connectionId, label) {
        this.#deps.instanceDefinitions.forgetConnection(connectionId);
        this.#deps.variables.values.forgetConnection(connectionId, label);
        this.#deps.variables.definitions.forgetConnection(connectionId, label);
        this.#deps.controls.clearConnectionState(connectionId);
    }
    async connectionEntityUpdate(entity, controlId) {
        const connection = this.getChild(entity.connectionId, true);
        if (!connection)
            return false;
        await connection.entityUpdate(entity, controlId);
        return true;
    }
    async connectionEntityDelete(entityModel, _controlId) {
        const connection = this.getChild(entityModel.connectionId, true);
        if (!connection)
            return false;
        await connection.entityDelete(entityModel);
        return true;
    }
    async connectionEntityLearnOptions(entityModel, controlId) {
        const connection = this.getChild(entityModel.connectionId);
        if (!connection)
            return undefined;
        return connection.entityLearnValues(entityModel, controlId);
    }
}
//# sourceMappingURL=Host.js.map