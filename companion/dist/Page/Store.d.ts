import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import type { PageModel } from '@companion-app/shared/Model/PageModel.js';
import { EventEmitter } from 'events';
import { DataStoreTableView } from '../Data/StoreBase.js';
interface PageStoreEvents {
    pagecount: [count: number];
    pageindexchange: [pageIds: Set<string>];
    controlLocationChanged: [controlId: string, location: ControlLocation | undefined];
    pageDataChanged: [pageNumber: number, pageInfo: PageModel | undefined];
}
/**
 * Public API interface for PageStore
 * This defines the contract for data access and basic operations
 */
export interface IPageStore extends EventEmitter<PageStoreEvents> {
    /**
     * Get the entire page table
     */
    getAll(): Record<number, PageModel>;
    /**
     * Get all ControlIds on the specified page
     */
    getAllControlIdsOnPage(pageNumber: number): string[];
    /**
     * Get all populated locations on the specified page
     */
    getAllPopulatedLocationsOnPage(pageNumber: number): ControlLocation[];
    /**
     * Get the id of the first page in the system
     */
    getFirstPageId(): string;
    /**
     * Get the internal id for a page, return undefined if page doesn't exist
     * Note that pageNumber is 1-based, as in the return value of `getPageNumber` or arg to `getPageInfo`
     */
    getPageId(pageNumber: number): string | undefined;
    /**
     * Get the index of the given page id
     */
    getPageNumber(pageId: string): number | null;
    /**
     * Check whether a page number exists
     */
    isPageValid(pageNumber: number): boolean;
    /**
     * Check whether a page id exists
     */
    isPageIdValid(pageId: string): boolean;
    /**
     * Get the location of a controlId
     */
    getLocationOfControlId(controlId: string): ControlLocation | undefined;
    /**
     * Get the controlId at a specific location
     */
    getControlIdAt(location: ControlLocation): string | null;
    /**
     * Get the controlId at a specific location using old bank index
     */
    getControlIdAtOldBankIndex(pageNumber: number, bank: number): string | null;
    /**
     * Get the total number of pages
     */
    getPageCount(): number;
    /**
     * Get a specific page object
     * @param pageNumber - the page id
     * @param [clone = false] - <code>true</code> if a copy should be returned
     */
    getPageInfo(pageNumber: number, clone?: boolean): PageModel | undefined;
    /**
     * Get the name for a page
     */
    getPageName(pageNumber: number): string | undefined;
    /**
     * Get the page id for a page offset from the specified id
     */
    getOffsetPageId(pageId: string, offset: number): string | null;
    /**
     * Get the page ids array (read-only)
     */
    getPageIds(): readonly string[];
    /**
     * Get pages by id object (read-only)
     */
    getPagesById(): Readonly<Record<string, PageModel>>;
}
/**
 * The class that manages page data storage and state
 * This class has minimal dependencies and focuses on data management
 *
 * @author Julian Waller <me@julusian.co.uk>
 * @since 3.0.0
 * @copyright 2024 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class PageStore extends EventEmitter<PageStoreEvents> implements IPageStore {
    #private;
    constructor(dbTable: DataStoreTableView<Record<string, PageModel>>);
    /**
     * Get the entire page table
     */
    getAll(): Record<number, PageModel>;
    /**
     * Get all ControlIds on the specified page
     */
    getAllControlIdsOnPage(pageNumber: number): string[];
    /**
     * Get all populated locations on the specified page
     */
    getAllPopulatedLocationsOnPage(pageNumber: number): ControlLocation[];
    /**
     * Get the id of the first page in the system
     */
    getFirstPageId(): string;
    /**
     * Get the internal id for a page, return undefined if page doesn't exist
     * Note that pageNumber is 1-based, as in the return value of `getPageNumber` or arg to `getPageInfo`
     */
    getPageId(pageNumber: number): string | undefined;
    /**
     * Get the index of the given page id
     */
    getPageNumber(pageId: string): number | null;
    /**
     * Check whether a page number exists
     */
    isPageValid(pageNumber: number): boolean;
    /**
     * Check whether a page id exists
     */
    isPageIdValid(pageId: string): boolean;
    /**
     * Get the location of a controlId
     */
    getLocationOfControlId(controlId: string): ControlLocation | undefined;
    /**
     * Get the controlId at a specific location
     */
    getControlIdAt(location: ControlLocation): string | null;
    /**
     * Get the controlId at a specific location using old bank index
     */
    getControlIdAtOldBankIndex(pageNumber: number, bank: number): string | null;
    /**
     * Get the total number of pages
     */
    getPageCount(): number;
    /**
     * Get a specific page object
     * @param pageNumber - the page number (1-based)
     * @param [clone = false] - <code>true</code> if a copy should be returned
     */
    getPageInfo(pageNumber: number, clone?: boolean): PageModel | undefined;
    /**
     * Get the name for a page
     */
    getPageName(pageNumber: number): string | undefined;
    /**
     * Get the page id for a page offset from the specified id
     */
    getOffsetPageId(pageId: string, offset: number): string | null;
    /**
     * Get the page ids array (read-only)
     */
    getPageIds(): readonly string[];
    /**
     * Get pages by id object (read-only)
     */
    getPagesById(): Readonly<Record<string, PageModel>>;
    /**
     * Set the controlId at a specific location
     */
    setControlIdAt(location: ControlLocation, controlId: string | null): boolean;
    /**
     * Internal method: Add a new page to the store
     * Used by PageController for page creation operations
     */
    _addPages(pageNames: string[], asPageNumber: number): PageModel[];
    /**
     * Internal method: Remove a page from the store
     * Used by PageController for page deletion operations
     */
    _removePage(pageId: string): void;
    /**
     * Internal method: Set page name
     * Used by PageController for name updates
     */
    _setPageName(pageNumber: number, name: string): Readonly<PageModel> | undefined;
    /**
     * Internal method: Reset a page's controls
     * Used by PageController for page reset operations
     */
    _resetPageControls(pageNumber: number): string[];
    /**
     * Internal method: Rebuild the location cache
     * Used by PageController when page order changes
     */
    _rebuildLocationCache(): void;
    /**
     * Internal method: Move a page in the order
     * Used by PageController for page reordering
     */
    _movePageInOrder(fromIndex: number, toIndex: number): void;
    /**
     * Internal method: Check if default page needs to be created and create it
     * Used by PageController during initialization
     */
    _ensureDefaultPageExists(): boolean;
}
export {};
