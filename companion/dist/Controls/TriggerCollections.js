import { CollectionsBaseController } from '../Resources/CollectionsBase.js';
import { publicProcedure, router } from '../UI/TRPC.js';
import z from 'zod';
export class TriggerCollections extends CollectionsBaseController {
    #events;
    #cleanUnknownCollectionIds;
    #recheckTriggersEnabled;
    #enabledCollectionIds = new Set();
    constructor(db, events, cleanUnknownCollectionIds, recheckTriggersEnabled) {
        super(db.getTableView('trigger_collections'));
        this.#events = events;
        this.#cleanUnknownCollectionIds = cleanUnknownCollectionIds;
        this.#recheckTriggersEnabled = recheckTriggersEnabled;
        // TODO: remove this soon - fixup existing data
        const fixupCollections = (collections) => {
            for (const collection of collections) {
                if (collection.metaData === undefined) {
                    collection.metaData = { enabled: true };
                }
                fixupCollections(collection.children || []);
            }
            return collections;
        };
        fixupCollections(this.data);
        this.#rebuildEnabledCollectionIds();
    }
    isCollectionEnabled(collectionId, onlyDirect = false) {
        if (!collectionId)
            return true;
        if (onlyDirect) {
            const info = this.findCollectionAndParent(collectionId);
            return !!info?.collection.metaData.enabled;
        }
        return this.#enabledCollectionIds.has(collectionId);
    }
    setCollectionEnabled(collectionId, enabled) {
        this.collectionModifyMetaData(collectionId, (collection) => {
            if (enabled === 'toggle') {
                collection.metaData.enabled = !collection.metaData.enabled;
            }
            else {
                collection.metaData.enabled = enabled;
            }
        });
    }
    #rebuildEnabledCollectionIds() {
        const newCollectionIdsSet = new Set();
        const processCollections = (collections) => {
            for (const collection of collections) {
                if (collection.metaData?.enabled) {
                    newCollectionIdsSet.add(collection.id);
                    processCollections(collection.children || []);
                }
            }
        };
        processCollections(this.data);
        this.#enabledCollectionIds = newCollectionIdsSet;
    }
    /**
     * Ensure that all collectionIds in triggers are valid collections
     */
    removeUnknownCollectionReferences() {
        this.#cleanUnknownCollectionIds(this.collectAllCollectionIds());
    }
    emitUpdateUser(_rows) {
        // Intercept this changed event, to rebuild the enabledCollectionIds set and apply it to the triggers
        this.#rebuildEnabledCollectionIds();
        this.#events.emit('trigger_collections_enabled');
        this.#recheckTriggersEnabled(this.#enabledCollectionIds);
    }
    createTrpcRouter() {
        return router({
            ...super.createTrpcRouterBase(),
            add: publicProcedure.input(z.object({ collectionName: z.string() })).mutation(async ({ input }) => {
                return this.collectionCreate(input.collectionName, {
                    enabled: true,
                });
            }),
            setEnabled: publicProcedure
                .input(z.object({
                collectionId: z.string(),
                enabled: z.boolean(),
            }))
                .mutation(async ({ input }) => {
                this.collectionModifyMetaData(input.collectionId, (collection) => {
                    collection.metaData.enabled = input.enabled;
                });
            }),
        });
    }
}
//# sourceMappingURL=TriggerCollections.js.map