import { IPageStore, PageStore } from './Store.js';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import type { PageModel, PageModelChangesUpdate } from '@companion-app/shared/Model/PageModel.js';
import { EventEmitter } from 'events';
import type { GraphicsController } from '../Graphics/Controller.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
interface PageControllerEvents {
    controlIdsMoved: [controlIds: string[]];
    clientUpdate: [update: PageModelChangesUpdate];
}
/**
 * The class that manages the user pages
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 1.1.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class PageController extends EventEmitter<PageControllerEvents> {
    #private;
    get store(): IPageStore;
    constructor(graphicsController: GraphicsController, controlsController: ControlsController, userconfigController: DataUserConfig, store: PageStore);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        watch: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<PageModelChangesUpdate | {
                type: "init";
                order: string[];
                pages: {
                    [x: string]: PageModel;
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
    /**
     * Deletes a page
     * Note: Controls will be orphaned if not explicitly deleted by the caller
     * @param pageNumber - the page id
     * @returns ControlIds referenced on the page
     */
    deletePage(pageNumber: number): string[];
    /**
     * Insert a new page, with the given page number
     */
    insertPages(asPageNumber: number, pageNames: string[]): string[];
    /**
     * Set the controlId at a specific location
     */
    setControlIdAt(location: ControlLocation, controlId: string | null): boolean;
    /**
     * Reset a page to defaults and empty
     * Note: Controls will be orphaned if not explicitly deleted by the caller
     * @param pageNumber - the page id
     * @param [redraw = true] - <code>true</code> if the graphics should invalidate
     * @returns ControlIds referenced on the page
     */
    resetPage(pageNumber: number, redraw?: boolean): string[];
    /**
     * Recreate the default nav buttons on a page
     */
    createPageDefaultNavButtons(pageNumber: number): void;
    /**
     * Finds all controls that are outside of the valid grid bounds
     */
    findAllOutOfBoundsControls(): string[];
    /**
     * Set/update a page
     * @param pageNumber - the page id
     * @param name - the page object containing the name
     * @param redraw - <code>true</code> if the graphics should invalidate
     */
    setPageName(pageNumber: number, name: string, redraw?: boolean): void;
}
export {};
