// SPDX-License-Identifier: Apache-2.0
/** Pagination helper (AIP-158): follows `nextPageToken` until the server returns none. */
/** The items of one list response: the first array-valued property (the contract names it per collection). */
export function pageItems(page) {
    for (const [key, value] of Object.entries(page ?? {})) {
        if (key !== "nextPageToken" && Array.isArray(value)) {
            return value;
        }
    }
    return [];
}
/**
 * Yields every item of a list operation, page after page.
 * `fetchPage` gets the page token (undefined for the first page) and returns the list response.
 */
export async function* paginate(fetchPage, options) {
    let token;
    let pages = 0;
    do {
        options?.signal?.throwIfAborted();
        const page = await fetchPage(token);
        pages++;
        for (const item of pageItems(page)) {
            yield item;
        }
        const next = page?.nextPageToken;
        token = typeof next === "string" && next !== "" ? next : undefined;
    } while (token !== undefined && (options?.maxPages === undefined || pages < options.maxPages));
}
/** Collects every item of a list operation into an array. */
export async function paginateAll(fetchPage, options) {
    const items = [];
    for await (const item of paginate(fetchPage, options)) {
        items.push(item);
    }
    return items;
}
