// SPDX-License-Identifier: Apache-2.0
/** Pagination helper (AIP-158): follows `nextPageToken` until the server returns none. */
export interface PaginateOptions {
    /** Stops after this many pages (default: no limit). */
    maxPages?: number;
    signal?: AbortSignal;
}
/** The items of one list response: the first array-valued property (the contract names it per collection). */
export declare function pageItems(page: Record<string, unknown>): unknown[];
/**
 * Yields every item of a list operation, page after page.
 * `fetchPage` gets the page token (undefined for the first page) and returns the list response.
 */
export declare function paginate(fetchPage: (pageToken?: string) => Promise<Record<string, any>>, options?: PaginateOptions): AsyncGenerator<any, void, undefined>;
/** Collects every item of a list operation into an array. */
export declare function paginateAll(fetchPage: (pageToken?: string) => Promise<Record<string, any>>, options?: PaginateOptions): Promise<any[]>;
