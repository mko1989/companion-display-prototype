import { CollectionsBaseController } from '../Resources/CollectionsBase.js';
import { publicProcedure, router } from '../UI/TRPC.js';
import z from 'zod';
export class CustomVariableCollections extends CollectionsBaseController {
    #cleanUnknownCollectionIds;
    constructor(db, cleanUnknownCollectionIds) {
        super(db.getTableView('custom_variable_collections'));
        this.#cleanUnknownCollectionIds = cleanUnknownCollectionIds;
    }
    /**
     * Ensure that all collectionIds in connections are valid collections
     */
    removeUnknownCollectionReferences() {
        this.#cleanUnknownCollectionIds(this.collectAllCollectionIds());
    }
    emitUpdateUser(_rows) {
        // No-op
    }
    createTrpcRouter() {
        return router({
            ...super.createTrpcRouterBase(),
            add: publicProcedure.input(z.object({ collectionName: z.string() })).mutation(async ({ input }) => {
                return this.collectionCreate(input.collectionName, null);
            }),
        });
    }
}
//# sourceMappingURL=CustomVariableCollections.js.map