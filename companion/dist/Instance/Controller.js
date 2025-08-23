/*
 * This file is part of the Companion project
 * Copyright (c) 2018 Bitfocus AS
 * Authors: William Viker <william@bitfocus.io>, Håkon Nessjøen <haakon@bitfocus.io>
 *
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for companion along with
 * this program.
 */
import { InstanceDefinitions } from './Definitions.js';
import { ModuleHost } from './Host.js';
import { InstanceStatus } from './Status.js';
import { cloneDeep } from 'lodash-es';
import { isLabelValid, makeLabelSafe } from '@companion-app/shared/Label.js';
import { InstanceModules } from './Modules.js';
import { ConnectionUpdatePolicy, } from '@companion-app/shared/Model/Connections.js';
import { ConnectionConfigStore } from './ConnectionConfigStore.js';
import { EventEmitter } from 'events';
import LogController from '../Log/Controller.js';
import { InstanceSharedUdpManager } from './SharedUdpManager.js';
import express from 'express';
import { InstanceInstalledModulesManager } from './InstalledModulesManager.js';
import { ModuleStoreService } from './ModuleStore.js';
import { translateOptionsIsVisibleAndUseVariables } from './Wrapper.js';
import { InstanceCollections } from './Collections.js';
import { publicProcedure, router, toIterable } from '../UI/TRPC.js';
import z from 'zod';
export class InstanceController extends EventEmitter {
    #logger = LogController.createLogger('Instance/Controller');
    #controlsController;
    #variablesController;
    #collectionsController;
    #configStore;
    #lastClientJson = null;
    definitions;
    status;
    moduleHost;
    modules;
    sharedUdpManager;
    modulesStore;
    userModulesManager;
    connectionApiRouter = express.Router();
    get collections() {
        return this.#collectionsController;
    }
    constructor(appInfo, db, cache, apiRouter, controls, graphics, variables, oscSender) {
        super();
        this.setMaxListeners(0);
        this.#variablesController = variables;
        this.#controlsController = controls;
        this.#configStore = new ConnectionConfigStore(db, (connectionIds, updateConnectionHost) => {
            // Ensure any changes to collectionId update the enabled state
            if (updateConnectionHost) {
                for (const connectionId of connectionIds) {
                    try {
                        this.#queueUpdateConnectionState(connectionId, true, false);
                    }
                    catch (e) {
                        this.#logger.warn(`Error updating connection state for ${connectionId}: `, e);
                    }
                }
            }
            this.broadcastChanges(connectionIds);
        });
        this.#collectionsController = new InstanceCollections(db, this.#configStore, () => {
            this.emit('connection_collections_enabled');
            this.#queueUpdateAllConnectionState();
        });
        this.sharedUdpManager = new InstanceSharedUdpManager();
        this.definitions = new InstanceDefinitions(this.#configStore);
        this.status = new InstanceStatus();
        this.modules = new InstanceModules(this, apiRouter, appInfo.modulesDir);
        this.moduleHost = new ModuleHost({
            controls: controls,
            variables: variables,
            oscSender: oscSender,
            instanceDefinitions: this.definitions,
            instanceStatus: this.status,
            sharedUdpManager: this.sharedUdpManager,
            setConnectionConfig: (connectionId, config, secrets, upgradeIndex) => {
                this.setInstanceLabelAndConfig(connectionId, {
                    label: null,
                    config,
                    secrets,
                    updatePolicy: null,
                    upgradeIndex,
                }, {
                    skipNotifyConnection: true,
                });
            },
            debugLogLine: (connectionId, level, message) => {
                this.emit(`debugLog:${connectionId}`, level, message);
            },
        }, this.modules, this.#configStore);
        this.modulesStore = new ModuleStoreService(appInfo, cache);
        this.userModulesManager = new InstanceInstalledModulesManager(appInfo, this.modules, this.modulesStore, this.#configStore, appInfo.modulesDir);
        this.modules.listenToStoreEvents(this.modulesStore);
        graphics.on('resubscribeFeedbacks', () => this.moduleHost.resubscribeAllFeedbacks());
        this.connectionApiRouter.use('/:label', (req, res, _next) => {
            const label = req.params.label;
            const connectionId = this.getIdForLabel(label) || label;
            const instance = this.moduleHost.getChild(connectionId);
            if (instance) {
                instance.executeHttpRequest(req, res);
            }
            else {
                res.status(404).send(JSON.stringify({ status: 404, message: 'Not Found' }));
            }
        });
        // Prepare for clients already
        this.broadcastChanges(this.#configStore.getAllInstanceIds());
    }
    getAllInstanceIds() {
        return this.#configStore.getAllInstanceIds();
    }
    /**
     * Handle an electron power event
     */
    powerStatusChange(event) {
        if (event == 'resume') {
            this.#logger.info('Power: Resuming');
            for (const id of this.#configStore.getAllInstanceIds()) {
                this.#queueUpdateConnectionState(id);
            }
        }
        else if (event == 'suspend') {
            this.#logger.info('Power: Suspending');
            this.moduleHost.queueStopAllConnections().catch((e) => {
                this.#logger.debug(`Error suspending instances: ${e?.message ?? e}`);
            });
        }
    }
    /**
     * Initialise instances
     * @param extraModulePath - extra directory to search for modules
     */
    async initInstances(extraModulePath) {
        await this.userModulesManager.init();
        await this.modules.initInstances(extraModulePath);
        const connectionIds = this.#configStore.getAllInstanceIds();
        this.#logger.silly('instance_init', connectionIds);
        for (const id of connectionIds) {
            this.#queueUpdateConnectionState(id);
        }
        this.emit('connection_added');
    }
    async reloadUsesOfModule(moduleId, versionId) {
        // restart usages of this module
        const { connectionIds, labels } = this.#configStore.findActiveUsagesOfModule(moduleId, versionId);
        for (const id of connectionIds) {
            // Restart it
            this.#queueUpdateConnectionState(id, false, true);
        }
        this.#logger.info(`Reloading ${labels.length} connections: ${labels.join(', ')}`);
    }
    findActiveUsagesOfModule(moduleId, versionId) {
        return this.#configStore.findActiveUsagesOfModule(moduleId, versionId);
    }
    /**
     *
     */
    setInstanceLabelAndConfig(id, values, options) {
        const connectionConfig = this.#configStore.getConfigForId(id);
        if (!connectionConfig) {
            this.#logger.warn(`setInstanceLabelAndConfig id "${id}" does not exist!`);
            return;
        }
        if (values.config) {
            // Mark as definitely been initialised
            connectionConfig.isFirstInit = false;
            // Update the config blob
            connectionConfig.config = values.config;
        }
        if (values.secrets) {
            // Update the secrets blob
            if (options?.patchSecrets) {
                // Patch the secrets, only updating those that are defined
                connectionConfig.secrets = {
                    ...connectionConfig.secrets,
                    ...values.secrets,
                };
            }
            else {
                connectionConfig.secrets = values.secrets;
            }
        }
        // Rename variables
        if (values.label && connectionConfig.label != values.label) {
            const oldLabel = connectionConfig.label;
            connectionConfig.label = values.label;
            this.#variablesController.values.connectionLabelRename(oldLabel, values.label);
            this.#variablesController.definitions.connectionLabelRename(oldLabel, values.label);
            this.#controlsController.renameVariables(oldLabel, values.label);
            this.definitions.updateVariablePrefixesForLabel(id, values.label);
        }
        if (values.updatePolicy !== null) {
            connectionConfig.updatePolicy = values.updatePolicy;
        }
        if (values.upgradeIndex !== null) {
            connectionConfig.lastUpgradeIndex = values.upgradeIndex;
        }
        this.emit('connection_updated', id);
        this.#configStore.commitChanges([id], false);
        const instance = this.moduleHost.getChild(id, true);
        if (values.label) {
            this.moduleHost.updateChildLabel(id, values.label);
        }
        const updateInstance = !!values.label || ((values.config || values.secrets) && !options?.skipNotifyConnection);
        if (updateInstance && instance) {
            instance.updateConfigAndLabel(connectionConfig).catch((e) => {
                instance.logger.warn('Error updating instance configuration: ' + e.message);
            });
        }
        this.#logger.debug(`instance "${connectionConfig.label}" configuration updated`);
    }
    /**
     * Add a new instance of a module with a predetermined label
     */
    addInstanceWithLabel(data, labelBase, props) {
        const moduleId = data.type;
        const product = data.product;
        if (props.versionId === null) {
            // Get the latest installed version
            props.versionId = this.modules.getLatestVersionOfModule(moduleId, false);
        }
        // Ensure the requested module and version is installed
        this.userModulesManager.ensureModuleIsInstalled(moduleId, props.versionId);
        const label = this.#configStore.makeLabelUnique(labelBase);
        if (this.getIdForLabel(label))
            throw new Error(`Label "${label}" already in use`);
        this.#logger.info('Adding connection ' + moduleId + ' ' + product);
        const [id, config] = this.#configStore.addConnection(moduleId, label, product, props);
        this.#queueUpdateConnectionState(id, true);
        this.#logger.silly('instance_add', id);
        this.emit('connection_added', id);
        return [id, config];
    }
    getLabelForInstance(id) {
        return this.#configStore.getConfigForId(id)?.label;
    }
    getIdForLabel(label) {
        return this.#configStore.getIdFromLabel(label);
    }
    getManifestForInstance(id) {
        const config = this.#configStore.getConfigForId(id);
        if (!config)
            return undefined;
        const moduleManifest = this.modules.getModuleManifest(config.instance_type, config.moduleVersionId);
        return moduleManifest?.manifest;
    }
    enableDisableInstance(id, state) {
        const connectionConfig = this.#configStore.getConfigForId(id);
        if (connectionConfig) {
            const label = connectionConfig.label;
            if (connectionConfig.enabled !== state) {
                this.#logger.info((state ? 'Enable' : 'Disable') + ' instance ' + label);
                connectionConfig.enabled = state;
                this.#configStore.commitChanges([id], false);
                this.#queueUpdateConnectionState(id, false, true);
            }
            else {
                if (state === true) {
                    this.#logger.warn(`Attempting to enable connection "${label}" that is already enabled`);
                }
                else {
                    this.#logger.warn(`Attempting to disable connection "${label}" that is already disabled`);
                }
            }
        }
    }
    async deleteInstance(id) {
        const config = this.#configStore.getConfigForId(id);
        if (!config) {
            this.#logger.warn(`Can't delete connection "${id}" which does not exist!`);
            return;
        }
        const label = config.label;
        this.#logger.info(`Deleting instance: ${label ?? id}`);
        try {
            this.moduleHost.queueUpdateConnectionState(id, null, true);
        }
        catch (e) {
            this.#logger.debug(`Error while deleting instance "${label ?? id}": `, e);
        }
        this.status.forgetConnectionStatus(id);
        this.#configStore.forgetConnection(id);
        this.emit('connection_deleted', id);
        // forward cleanup elsewhere
        this.definitions.forgetConnection(id);
        this.#variablesController.values.forgetConnection(id, label);
        this.#variablesController.definitions.forgetConnection(id, label);
        this.#controlsController.forgetConnection(id);
    }
    async deleteAllInstances(deleteCollections) {
        const ps = [];
        for (const instanceId of this.#configStore.getAllInstanceIds()) {
            ps.push(this.deleteInstance(instanceId));
        }
        if (deleteCollections) {
            this.#collectionsController.discardAllCollections();
        }
        await Promise.all(ps);
    }
    /**
     * Get information for the metrics system about the current connections
     */
    getConnectionsMetrics() {
        return this.#configStore.getModuleVersionsMetrics();
    }
    /**
     * Stop/destroy all running instances
     */
    async destroyAllInstances() {
        return this.moduleHost.queueStopAllConnections();
    }
    /**
     * Inform clients of changes to the list of connections
     */
    broadcastChanges(connectionIds) {
        const newJson = this.getClientJson();
        const changes = [];
        if (!this.#lastClientJson) {
            this.#lastClientJson = cloneDeep(newJson);
            for (const connectionId of Object.keys(newJson)) {
                changes.push({ type: 'update', id: connectionId, info: newJson[connectionId] });
            }
        }
        else {
            for (const connectionId of connectionIds) {
                if (!newJson[connectionId]) {
                    delete this.#lastClientJson[connectionId];
                    changes.push({ type: 'remove', id: connectionId });
                }
                else {
                    this.#lastClientJson[connectionId] = cloneDeep(newJson[connectionId]);
                    changes.push({ type: 'update', id: connectionId, info: newJson[connectionId] });
                }
            }
        }
        // Now broadcast to any interested clients
        if (this.listenerCount('uiUpdate') > 0) {
            this.emit('uiUpdate', changes);
        }
    }
    /**
     *
     */
    exportInstance(instanceId, minimal = false, clone = true) {
        const rawObj = this.#configStore.getConfigForId(instanceId);
        if (!rawObj)
            return undefined;
        const obj = minimal
            ? {
                instance_type: rawObj.instance_type,
                label: rawObj.label,
                lastUpgradeIndex: rawObj.lastUpgradeIndex,
            }
            : {
                ...rawObj,
                moduleVersionId: rawObj.moduleVersionId ?? undefined,
            };
        return clone ? cloneDeep(obj) : obj;
    }
    exportAll(includeSecrets) {
        return this.#configStore.exportAll(includeSecrets);
    }
    /**
     * Get the status of an instance
     */
    getConnectionStatus(connectionId) {
        return this.status.getConnectionStatus(connectionId);
    }
    /**
     * Get the config object of an instance
     */
    getInstanceConfig(connectionId) {
        return this.#configStore.getConfigForId(connectionId);
    }
    #queueUpdateAllConnectionState() {
        // Queue an update of all connections
        for (const id of this.#configStore.getAllInstanceIds()) {
            try {
                this.#queueUpdateConnectionState(id);
            }
            catch (e) {
                this.#logger.error(`Error updating connection state for ${id}: `, e);
            }
        }
    }
    /**
     * Start an instance running
     */
    #queueUpdateConnectionState(id, forceCommitChanges = false, forceRestart = false) {
        const config = this.#configStore.getConfigForId(id);
        if (!config)
            throw new Error('Cannot activate unknown module');
        let changed = false;
        // Seamless fixup old configs
        if (!config.moduleVersionId) {
            config.moduleVersionId = this.modules.getLatestVersionOfModule(config.instance_type, true);
            changed = !!config.moduleVersionId;
        }
        // Ensure that the label is valid according to the new rules
        // This is excessive to do at every activation, but it needs to be done once everything is loaded, not when upgrades are run
        const safeLabel = makeLabelSafe(config.label);
        if (safeLabel !== config.label) {
            this.setInstanceLabelAndConfig(id, {
                label: safeLabel,
                config: null,
                secrets: null,
                updatePolicy: null,
                upgradeIndex: null,
            }, { skipNotifyConnection: true });
            changed = true;
        }
        if (changed || forceCommitChanges) {
            // If we changed the config, we need to commit it
            this.#configStore.commitChanges([id], false);
        }
        const enableConnection = config.enabled !== false && this.collections.isCollectionEnabled(config.collectionId);
        this.moduleHost.queueUpdateConnectionState(id, enableConnection
            ? {
                label: config.label,
                moduleId: config.instance_type,
                moduleVersionId: config.moduleVersionId,
            }
            : null, forceRestart);
    }
    createTrpcRouter() {
        const self = this;
        const selfEvents = this;
        return router({
            collections: this.collections.createTrpcRouter(),
            definitions: this.definitions.createTrpcRouter(),
            modules: this.modules.createTrpcRouter(),
            modulesManager: this.userModulesManager.createTrpcRouter(),
            modulesStore: this.modulesStore.createTrpcRouter(),
            statuses: this.status.createTrpcRouter(),
            watch: publicProcedure.subscription(async function* ({ signal }) {
                const changes = toIterable(selfEvents, 'uiUpdate', signal);
                yield [{ type: 'init', info: self.#lastClientJson || self.getClientJson() }];
                for await (const [change] of changes) {
                    yield change;
                }
            }),
            add: publicProcedure
                .input(z.object({
                module: z.object({
                    type: z.string(),
                    product: z.string().optional(),
                }),
                label: z.string(),
                versionId: z.string(),
            }))
                .mutation(({ input }) => {
                const connectionInfo = this.addInstanceWithLabel(input.module, input.label, {
                    versionId: input.versionId,
                    updatePolicy: ConnectionUpdatePolicy.Stable,
                    disabled: false,
                });
                return connectionInfo[0];
            }),
            delete: publicProcedure
                .input(z.object({
                connectionId: z.string(),
            }))
                .mutation(async ({ input }) => {
                await this.deleteInstance(input.connectionId);
            }),
            reorder: publicProcedure
                .input(z.object({
                collectionId: z.string().nullable(),
                connectionId: z.string(),
                dropIndex: z.number(),
            }))
                .mutation(({ input }) => {
                this.#configStore.moveConnection(input.collectionId, input.connectionId, input.dropIndex);
            }),
            setEnabled: publicProcedure
                .input(z.object({
                connectionId: z.string(),
                enabled: z.boolean(),
            }))
                .mutation(({ input }) => {
                this.enableDisableInstance(input.connectionId, input.enabled);
            }),
            edit: publicProcedure
                .input(z.object({
                connectionId: z.string(),
            }))
                .query(async ({ input }) => {
                // Check if the instance exists
                const instanceConf = this.#configStore.getConfigForId(input.connectionId);
                if (!instanceConf)
                    return null;
                // Make sure the collection is enabled
                if (!this.collections.isCollectionEnabled(instanceConf.collectionId))
                    return null;
                const instance = this.moduleHost.getChild(input.connectionId);
                if (!instance)
                    return null;
                try {
                    // TODO: making types match is messy
                    const fields = await instance.requestConfigFields();
                    const instanceSecrets = instanceConf.secrets || {};
                    const hasSecrets = {};
                    for (const field of fields) {
                        if (field.type.startsWith('secret')) {
                            hasSecrets[field.id] = !!instanceSecrets[field.id];
                        }
                    }
                    const result = {
                        fields: translateOptionsIsVisibleAndUseVariables(fields || [], true),
                        config: instanceConf.config,
                        hasSecrets,
                    };
                    return result;
                }
                catch (e) {
                    this.#logger.silly(`Failed to load instance config_fields: ${e.message}`);
                    return null;
                }
            }),
            setLabelAndConfig: publicProcedure
                .input(z.object({
                connectionId: z.string(),
                label: z.string(),
                config: z.record(z.string(), z.any()),
                secrets: z.record(z.string(), z.any()),
                updatePolicy: z.enum(ConnectionUpdatePolicy),
            }))
                .mutation(({ input }) => {
                const idUsingLabel = this.getIdForLabel(input.label);
                if (idUsingLabel && idUsingLabel !== input.connectionId) {
                    return 'duplicate label';
                }
                if (!isLabelValid(input.label)) {
                    return 'invalid label';
                }
                this.setInstanceLabelAndConfig(input.connectionId, {
                    label: input.label,
                    config: input.config,
                    secrets: input.secrets,
                    updatePolicy: input.updatePolicy,
                    upgradeIndex: null,
                }, {
                    patchSecrets: true,
                });
                return null;
            }),
            setLabelAndVersion: publicProcedure
                .input(z.object({
                connectionId: z.string(),
                label: z.string(),
                versionId: z.string().nullable(),
                updatePolicy: z.enum(ConnectionUpdatePolicy).nullable(),
            }))
                .mutation(({ input }) => {
                this.#logger.info('Setting label and version', input.connectionId, input.label, input.versionId);
                const idUsingLabel = this.getIdForLabel(input.label);
                if (idUsingLabel && idUsingLabel !== input.connectionId) {
                    return 'duplicate label';
                }
                if (!isLabelValid(input.label)) {
                    return 'invalid label';
                }
                // TODO - refactor/optimise/tidy this
                this.setInstanceLabelAndConfig(input.connectionId, {
                    label: input.label,
                    config: null,
                    secrets: null,
                    updatePolicy: null,
                    upgradeIndex: null,
                });
                const config = this.#configStore.getConfigForId(input.connectionId);
                if (!config)
                    return 'no connection';
                // Don't validate the version, as it might not yet be installed
                // const moduleInfo = this.modules.getModuleManifest(config.instance_type, versionId)
                // if (!moduleInfo) throw new Error(`Unknown module type or version ${config.instance_type} (${versionId})`)
                if (input.versionId?.includes('@')) {
                    // Its a moduleId and version
                    const [moduleId, version] = input.versionId.split('@');
                    config.instance_type = moduleId;
                    config.moduleVersionId = version || null;
                }
                else {
                    // Its a simple version
                    config.moduleVersionId = input.versionId;
                }
                // Update the config
                if (input.updatePolicy)
                    config.updatePolicy = input.updatePolicy;
                this.#configStore.commitChanges([input.connectionId], false);
                // Install the module if needed
                const moduleInfo = this.modules.getModuleManifest(config.instance_type, config.moduleVersionId);
                if (!moduleInfo) {
                    this.userModulesManager.ensureModuleIsInstalled(config.instance_type, config.moduleVersionId);
                }
                // Trigger a restart (or as much as possible)
                if (config.enabled) {
                    this.#queueUpdateConnectionState(input.connectionId, false, true);
                }
                return null;
            }),
            setModuleAndVersion: publicProcedure
                .input(z.object({
                connectionId: z.string(),
                moduleId: z.string(),
                versionId: z.string().nullable(),
            }))
                .mutation(({ input }) => {
                const config = this.#configStore.getConfigForId(input.connectionId);
                if (!config)
                    return 'no connection';
                // Don't validate the version, as it might not yet be installed
                // const moduleInfo = this.modules.getModuleManifest(config.instance_type, versionId)
                // if (!moduleInfo) throw new Error(`Unknown module type or version ${config.instance_type} (${versionId})`)
                // Update the config
                config.instance_type = input.moduleId;
                config.moduleVersionId = input.versionId;
                // if (updatePolicy) config.updatePolicy = updatePolicy
                this.#configStore.commitChanges([input.connectionId], false);
                // Install the module if needed
                const moduleInfo = this.modules.getModuleManifest(config.instance_type, input.versionId);
                if (!moduleInfo) {
                    this.userModulesManager.ensureModuleIsInstalled(config.instance_type, input.versionId);
                }
                // Trigger a restart (or as much as possible)
                if (config.enabled) {
                    this.#queueUpdateConnectionState(input.connectionId, false, true);
                }
                return null;
            }),
            debugLog: publicProcedure
                .input(z.object({
                connectionId: z.string(),
            }))
                .subscription(async function* ({ signal, input }) {
                if (!self.#configStore.getConfigForId(input.connectionId))
                    throw new Error(`Unknown connectionId ${input.connectionId}`);
                const lines = toIterable(selfEvents, `debugLog:${input.connectionId}`, signal);
                for await (const [level, message] of lines) {
                    yield { level, message };
                }
            }),
        });
    }
    getClientJson() {
        const result = this.#configStore.getPartialClientJson();
        for (const [id, config] of Object.entries(result)) {
            const instance = this.moduleHost.getChild(id, true);
            if (instance) {
                config.hasRecordActionsHandler = instance.hasRecordActionsHandler;
            }
        }
        return result;
    }
}
//# sourceMappingURL=Controller.js.map