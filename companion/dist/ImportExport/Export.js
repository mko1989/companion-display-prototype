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
import os from 'os';
import { getTimestamp, isFalsey } from '../Resources/Util.js';
import { ParseControlId } from '@companion-app/shared/ControlId.js';
import archiver from 'archiver';
import path from 'path';
import fs from 'fs';
import { stringify as csvStringify } from 'csv-stringify/sync';
import LogController from '../Log/Controller.js';
import { compileUpdatePayload } from '../UI/UpdatePayload.js';
import { FILE_VERSION } from './Constants.js';
import { formatAttachmentFilename, stringifyExport } from './Util.js';
export class ExportController {
    #logger = LogController.createLogger('ImportExport/Controller');
    #appInfo;
    #controlsController;
    #instancesController;
    #pagesStore;
    #surfacesController;
    #userConfigController;
    #variablesController;
    constructor(appInfo, apiRouter, controls, instance, pageStore, surfaces, userconfig, variablesController) {
        this.#appInfo = appInfo;
        this.#controlsController = controls;
        this.#instancesController = instance;
        this.#pagesStore = pageStore;
        this.#surfacesController = surfaces;
        this.#userConfigController = userconfig;
        this.#variablesController = variablesController;
        // Setup the API routes
        apiRouter.get('/export/triggers/all', this.#exportTriggerListHandler);
        apiRouter.get('/export/triggers/single/:id', this.#exportTriggerSingleHandler);
        apiRouter.get('/export/page/:page', this.#exportPageSingleHandler);
        apiRouter.get('/export/custom', this.#exportCustomHandler);
        apiRouter.get('/export/full', this.#exportFullHandler);
        apiRouter.get('/export/log', this.#exportLogHandler);
        apiRouter.get('/export/support', this.#exportSupportBundleHandler);
    }
    #exportTriggerListHandler = (req, res, next) => {
        const triggerControls = this.#controlsController.getAllTriggers();
        const exp = this.#generateTriggersExport(triggerControls, true);
        const filename = this.#generateFilename(String(req.query.filename), 'trigger_list', 'companionconfig');
        downloadBlob(this.#logger, res, next, exp, filename, String(req.query.format));
    };
    #exportTriggerSingleHandler = (req, res, next) => {
        const control = this.#controlsController.getTrigger(req.params.id);
        if (control) {
            const exp = this.#generateTriggersExport([control], false);
            const triggerName = control.options.name.toLowerCase().replace(/\W/, '');
            const filename = this.#generateFilename(String(req.query.filename), `trigger_${triggerName}`, 'companionconfig');
            downloadBlob(this.#logger, res, next, exp, filename, String(req.query.format));
        }
        else {
            next();
        }
    };
    #exportPageSingleHandler = (req, res, next) => {
        const page = Number(req.params.page);
        if (isNaN(page)) {
            next();
        }
        else {
            const pageInfo = this.#pagesStore.getPageInfo(page, true);
            if (!pageInfo)
                throw new Error(`Page "${page}" not found!`);
            const referencedConnectionIds = new Set();
            const referencedConnectionLabels = new Set();
            const referencedVariables = new Set();
            const pageExport = this.#generatePageExportInfo(pageInfo, referencedConnectionIds, referencedConnectionLabels, referencedVariables);
            // Collect referenced connections and  collections
            const instancesExport = this.#generateReferencedConnectionConfigs(referencedConnectionIds, referencedConnectionLabels);
            const referencedConnectionCollectionIds = this.#collectReferencedCollectionIds(Object.values(instancesExport));
            const filteredConnectionCollections = this.#filterReferencedCollections(this.#instancesController.collections.collectionData, referencedConnectionCollectionIds);
            // Export file protocol version
            const exp = {
                version: FILE_VERSION,
                type: 'page',
                companionBuild: this.#appInfo.appBuild,
                page: pageExport,
                instances: instancesExport,
                connectionCollections: filteredConnectionCollections,
                oldPageNumber: page,
            };
            const filename = this.#generateFilename(String(req.query.filename), `page${page}`, 'companionconfig');
            downloadBlob(this.#logger, res, next, exp, filename, String(req.query.format));
        }
    };
    #exportCustomHandler = (req, res, next) => {
        const exp = this.generateCustomExport(req.query);
        const filename = this.#generateFilename(String(req.query.filename), '', 'companionconfig');
        downloadBlob(this.#logger, res, next, exp, filename, String(req.query.format));
    };
    #exportFullHandler = (req, res, next) => {
        const exp = this.generateCustomExport(null);
        const filename = this.#generateFilename(String(this.#userConfigController.getKey('default_export_filename')), 'full_config', 'companionconfig');
        downloadBlob(this.#logger, res, next, exp, filename, String(req.query.format));
    };
    #exportLogHandler = (_req, res, _next) => {
        const logs = LogController.getAllLines();
        const filename = this.#generateFilename(String(this.#userConfigController.getKey('default_export_filename')), 'companion_log', 'csv');
        const csvOut = csvStringify([
            ['Date', 'Module', 'Type', 'Log'],
            ...logs.map((line) => [new Date(line.time).toISOString(), line.source, line.level, line.message]),
        ]);
        sendExportData(res, {
            data: csvOut,
            contentType: 'text/csv',
            ...formatAttachmentFilename(filename),
        });
    };
    #exportSupportBundleHandler = async (_req, res, _next) => {
        // Export support zip
        const archive = archiver('zip', { zlib: { level: 9 } });
        archive.on('error', (err) => {
            console.log(err);
        });
        //on stream closed we can end the request
        archive.on('end', () => {
            this.#logger.debug(`Support export wrote ${+archive.pointer()} bytes`);
        });
        //set the archive name
        const filename = this.#generateFilename(String(this.#userConfigController.getKey('default_export_filename')), 'companion-config', 'zip');
        res.attachment(filename);
        //this is the streaming magic
        archive.pipe(res);
        archive.glob('*', {
            cwd: this.#appInfo.configDir,
            nodir: true,
            ignore: [
                'cloud', // Ignore companion-cloud credentials
            ],
        }, {});
        // Add the logs if found
        const logsDir = path.join(this.#appInfo.configDir, '../logs');
        if (fs.existsSync(logsDir)) {
            archive.glob('*', {
                cwd: logsDir,
                nodir: true,
            }, {
                prefix: 'logs',
            });
        }
        {
            const logs = LogController.getAllLines();
            let out = `"Date","Module","Type","Log"\r\n`;
            for (const line of logs) {
                out += `${new Date(line.time).toISOString()},"${line.source}","${line.level}","${line.message}"\r\n`;
            }
            archive.append(out, { name: 'log.csv' });
        }
        try {
            const payload = compileUpdatePayload(this.#appInfo);
            const out = JSON.stringify(payload);
            archive.append(out, { name: 'user.json' });
        }
        catch (e) {
            this.#logger.debug(`Support bundle append user: ${e}`);
        }
        await archive.finalize();
    };
    //Parse variables and generate filename based on export type
    #generateFilename(filename, exportType, fileExt) {
        //If the user isn't using their default file name, don't append any extra info in file name since it was a manual choice
        const useDefault = filename == this.#userConfigController.getKey('default_export_filename');
        const parser = this.#variablesController.values.createVariablesAndExpressionParser(null, null, null);
        const parsedName = parser.parseVariables(filename).text;
        return parsedName && parsedName !== 'undefined'
            ? `${parsedName}${exportType && useDefault ? '_' + exportType : ''}.${fileExt}`
            : `${os.hostname()}_${getTimestamp()}_${exportType}.${fileExt}`;
    }
    #generateTriggersExport(triggerControls, includeCollections) {
        const triggersExport = {};
        const referencedConnectionIds = new Set();
        const referencedConnectionLabels = new Set();
        const referencedVariables = new Set();
        const referencedCollectionIds = new Set();
        for (const control of triggerControls) {
            const parsedId = ParseControlId(control.controlId);
            if (parsedId?.type === 'trigger') {
                triggersExport[parsedId.trigger] = control.toJSON(false);
                control.collectReferencedConnectionsAndVariables(referencedConnectionIds, referencedConnectionLabels, referencedVariables);
                // Collect referenced collection IDs
                if (control.options.collectionId) {
                    referencedCollectionIds.add(control.options.collectionId);
                }
            }
        }
        // Filter collections to only include those explicitly referenced or their parents
        const allTriggerCollections = includeCollections ? this.#controlsController.exportTriggerCollections() : [];
        const triggerCollections = includeCollections
            ? this.#filterReferencedCollections(allTriggerCollections, referencedCollectionIds)
            : [];
        // Collect referenced connection and collections
        const instancesExport = this.#generateReferencedConnectionConfigs(referencedConnectionIds, referencedConnectionLabels);
        const referencedConnectionCollectionIds = this.#collectReferencedCollectionIds(Object.values(instancesExport));
        const filteredConnectionCollections = this.#filterReferencedCollections(this.#instancesController.collections.collectionData, referencedConnectionCollectionIds);
        return {
            type: 'trigger_list',
            version: FILE_VERSION,
            companionBuild: this.#appInfo.appBuild,
            triggers: triggersExport,
            triggerCollections: triggerCollections,
            instances: instancesExport,
            connectionCollections: filteredConnectionCollections,
        };
    }
    /**
     * Filter collections to only include those explicitly referenced by items,
     * or any parent collections of those which are referenced.
     * This ensures we don't export unnecessary collections but maintain the collection hierarchy.
     *
     * @param allCollections - All available collections
     * @param referencedCollectionIds - Set of collection IDs that are actually referenced by items
     * @returns Filtered collections array with shallow cloning to avoid mutation
     */
    #filterReferencedCollections(allCollections, referencedCollectionIds) {
        if (referencedCollectionIds.size === 0) {
            return [];
        }
        const filterCollections = (collections) => {
            return collections
                .map((collection) => {
                const shouldIncludeSelf = referencedCollectionIds.has(collection.id);
                const childCollections = filterCollections(collection.children);
                if (shouldIncludeSelf || childCollections.length > 0) {
                    return {
                        ...collection,
                        children: childCollections,
                    };
                }
                else {
                    return null;
                }
            })
                .filter((collection) => !!collection);
        };
        return filterCollections(allCollections);
    }
    #generateReferencedConnectionConfigs(referencedConnectionIds, referencedConnectionLabels, minimalExport = false) {
        const instancesExport = {};
        referencedConnectionIds.delete('internal'); // Ignore the internal module
        for (const connectionId of referencedConnectionIds) {
            instancesExport[connectionId] = this.#instancesController.exportInstance(connectionId, minimalExport);
        }
        referencedConnectionLabels.delete('internal'); // Ignore the internal module
        for (const label of referencedConnectionLabels) {
            const connectionId = this.#instancesController.getIdForLabel(label);
            if (connectionId) {
                instancesExport[connectionId] = this.#instancesController.exportInstance(connectionId, minimalExport);
            }
        }
        return instancesExport;
    }
    #generatePageExportInfo(pageInfo, referencedConnectionIds, referencedConnectionLabels, referencedVariables) {
        const pageExport = {
            id: pageInfo.id,
            name: pageInfo.name,
            controls: {},
            gridSize: this.#userConfigController.getKey('gridSize'),
        };
        for (const [row, rowObj] of Object.entries(pageInfo.controls)) {
            for (const [column, controlId] of Object.entries(rowObj)) {
                const control = this.#controlsController.getControl(controlId);
                if (controlId && control && control.type !== 'trigger') {
                    if (!pageExport.controls[Number(row)])
                        pageExport.controls[Number(row)] = {};
                    pageExport.controls[Number(row)][Number(column)] = control.toJSON(false);
                    control.collectReferencedConnectionsAndVariables(referencedConnectionIds, referencedConnectionLabels, referencedVariables);
                }
            }
        }
        return pageExport;
    }
    generateCustomExport(config) {
        // Export file protocol version
        const exp = {
            version: FILE_VERSION,
            type: 'full',
            companionBuild: this.#appInfo.appBuild,
        };
        const rawControls = this.#controlsController.getAllControls();
        const referencedConnectionIds = new Set();
        const referencedConnectionLabels = new Set();
        const referencedVariables = new Set();
        if (!config || !isFalsey(config.buttons)) {
            exp.pages = {};
            const pageInfos = this.#pagesStore.getAll();
            for (const [pageNumber, rawPageInfo] of Object.entries(pageInfos)) {
                exp.pages[Number(pageNumber)] = this.#generatePageExportInfo(rawPageInfo, referencedConnectionIds, referencedConnectionLabels, referencedVariables);
            }
        }
        if (!config || !isFalsey(config.triggers)) {
            const triggersExport = {};
            for (const control of rawControls.values()) {
                if (control.type === 'trigger') {
                    const parsedId = ParseControlId(control.controlId);
                    if (parsedId?.type === 'trigger') {
                        triggersExport[parsedId.trigger] = control.toJSON(false);
                        control.collectReferencedConnectionsAndVariables(referencedConnectionIds, referencedConnectionLabels, referencedVariables);
                    }
                }
            }
            exp.triggers = triggersExport;
            exp.triggerCollections = this.#controlsController.exportTriggerCollections();
        }
        if (!config || !isFalsey(config.customVariables)) {
            exp.custom_variables = this.#variablesController.custom.getDefinitions();
            exp.customVariablesCollections = this.#variablesController.custom.exportCollections();
        }
        if (!config || !isFalsey(config.connections)) {
            // TODO: whether to include secrets should be configurable. Perhaps these should be encrypted too?
            exp.instances = this.#instancesController.exportAll(false);
            exp.connectionCollections = this.#instancesController.collections.collectionData;
        }
        else {
            exp.instances = this.#generateReferencedConnectionConfigs(referencedConnectionIds, referencedConnectionLabels, true);
            const referencedConnectionCollectionIds = this.#collectReferencedCollectionIds(Object.values(exp.instances));
            exp.connectionCollections = this.#filterReferencedCollections(this.#instancesController.collections.collectionData, referencedConnectionCollectionIds);
        }
        if (!config || !isFalsey(config.surfaces)) {
            const surfaces = this.#surfacesController.exportAll();
            const surfaceGroups = this.#surfacesController.exportAllGroups();
            const findPage = (id) => this.#pagesStore.getPageNumber(id);
            // Convert internal page refs to page numbers.
            // Note that `page`, which is a holdover from previous times, is already recorded as a number...
            const setExportPageId = (groupConfig) => {
                groupConfig.last_page = findPage(groupConfig.last_page_id) ?? 1;
                groupConfig.startup_page = findPage(groupConfig.startup_page_id) ?? 1;
            };
            for (const surface of Object.values(surfaces)) {
                setExportPageId(surface.groupConfig);
            }
            for (const groupConfig of Object.values(surfaceGroups)) {
                setExportPageId(groupConfig);
            }
            exp.surfaces = surfaces;
            exp.surfaceGroups = surfaceGroups;
        }
        return exp;
    }
    #collectReferencedCollectionIds(items) {
        const referencedCollectionIds = new Set();
        for (const item of items) {
            if (item.collectionId) {
                referencedCollectionIds.add(item.collectionId);
            }
        }
        return referencedCollectionIds;
    }
}
function parseDownloadFormat(raw) {
    if (raw === 'json-gz' || raw === 'json' || raw === 'yaml')
        return raw;
    return undefined;
}
function sendExportData(res, data) {
    res.status(200);
    res.set({
        'Content-Type': data.contentType,
        'Content-Disposition': `attachment; filename=${data.asciiFilename}; filename*=UTF-8''${data.utf8Filename}`,
    });
    res.end(data.data);
}
function downloadBlob(logger, res, next, data, filename, formatStr) {
    stringifyExport(logger, data, filename, parseDownloadFormat(formatStr))
        .then((data) => {
        if (data) {
            sendExportData(res, data);
        }
        else {
            next(new Error(`Unknown format: ${formatStr}`));
        }
    })
        .catch((err) => {
        logger.error(`Failed to stringify export data: ${err}`);
        next(err);
    });
}
//# sourceMappingURL=Export.js.map