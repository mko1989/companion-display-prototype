import { EventEmitter } from 'events';
import { publicProcedure, router } from '../UI/TRPC.js';
import { nanoid } from 'nanoid';
import z from 'zod';
export class DisplayController extends EventEmitter {
    #db;
    #displaysTable;
    constructor(db) {
        super();
        this.setMaxListeners(0);
        this.#db = db;
        this.#displaysTable = this.#db.getTableView('displays');
    }
    list() {
        const all = this.#displaysTable.all();
        return Object.values(all).map((d) => ({ id: d.id, name: d.name, isShared: !!d.isShared, shareId: d.shareId }));
    }
    get(id) {
        const all = this.#displaysTable.all();
        return Object.values(all).find((d) => d.id === id);
    }
    getByShareId(shareId) {
        const all = this.#displaysTable.all();
        return Object.values(all).find((d) => d.isShared && d.shareId === shareId);
    }
    create(name) {
        const id = nanoid();
        const model = {
            id,
            name: name || 'New Display',
            description: '',
            isShared: false,
            shareId: undefined,
            theme: undefined,
            backgroundColor: '#000000',
            viewport: null,
            widgets: [
                {
                    id: nanoid(),
                    type: 'textValue',
                    x: 0,
                    y: 0,
                    w: 4,
                    h: 2,
                    config: {
                        connectionLabel: 'internal',
                        variableName: 'time_hms',
                    },
                },
            ],
        };
        this.#displaysTable.set(id, model);
        return id;
    }
    update(model) {
        if (!model?.id)
            return false;
        this.#displaysTable.set(model.id, model);
        return true;
    }
    delete(id) {
        this.#displaysTable.delete(id);
        return true;
    }
    share(id, enable) {
        const display = this.get(id);
        if (!display)
            return undefined;
        if (enable) {
            display.isShared = true;
            display.shareId = display.shareId || nanoid();
        }
        else {
            display.isShared = false;
        }
        this.#displaysTable.set(display.id, display);
        return display;
    }
    createTrpcRouter() {
        const widgetSchema = z.object({
            id: z.string(),
            type: z.string(),
            x: z.number().int().min(0),
            y: z.number().int().min(0),
            w: z.number().int().min(1).max(12),
            h: z.number().int().min(1),
            config: z.record(z.string(), z.unknown()),
        });
        const displaySchema = z.object({
            id: z.string(),
            name: z.string().min(1),
            description: z.string().optional(),
            isShared: z.boolean(),
            shareId: z.string().optional(),
            theme: z.string().optional(),
            backgroundColor: z.string().optional(),
            viewport: z
                .object({ width: z.number().optional(), height: z.number().optional() })
                .nullable()
                .optional(),
            widgets: z.array(widgetSchema),
        });
        return router({
            list: publicProcedure.query(() => this.list()),
            get: publicProcedure.input(z.object({ id: z.string() })).query(({ input }) => this.get(input.id)),
            getByShareId: publicProcedure
                .input(z.object({ shareId: z.string() }))
                .query(({ input }) => this.getByShareId(input.shareId)),
            create: publicProcedure
                .input(z.object({ name: z.string().optional() }))
                .mutation(({ input }) => this.create(input.name || 'New Display')),
            update: publicProcedure
                .input(z.object({ model: displaySchema }))
                .mutation(({ input }) => this.update(input.model)),
            delete: publicProcedure.input(z.object({ id: z.string() })).mutation(({ input }) => this.delete(input.id)),
            share: publicProcedure
                .input(z.object({ id: z.string(), enable: z.boolean() }))
                .mutation(({ input }) => this.share(input.id, input.enable)),
        });
    }
}
//# sourceMappingURL=Controller.js.map