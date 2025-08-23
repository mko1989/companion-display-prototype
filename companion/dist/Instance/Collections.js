import { CollectionsBaseController } from '../Resources/CollectionsBase.js';
import { publicProcedure, router } from '../UI/TRPC.js';
import z from 'zod';
export class InstanceCollections extends CollectionsBaseController {
    #emitUpdated;
    #configStore;
    constructor(db, configStore, emitUpdated) {
        super(db.getTableView('connection_collections'));
        this.#emitUpdated = emitUpdated;
        this.#configStore = configStore;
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
    }
    isCollectionEnabled(collectionId) {
        if (!collectionId)
            return true;
        const info = this.findCollectionAndParent(collectionId);
        return !!info?.collection.metaData.enabled;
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
    /**
     * Ensure that all collectionIds in connections are valid collections
     */
    removeUnknownCollectionReferences() {
        this.#configStore.cleanUnknownCollectionIds(this.collectAllCollectionIds());
    }
    emitUpdateUser(_rows) {
        // Emit event to trigger feedback updates for connection collection enabled states
        this.#emitUpdated();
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
//# sourceMappingURL=Collections.js.map