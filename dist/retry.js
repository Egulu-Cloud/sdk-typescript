// SPDX-License-Identifier: Apache-2.0
/**
 * The one client retry policy (C-156; ADR-0102 section 5). The Go and Python SDKs implement the same rules:
 *  - capped exponential backoff with full jitter: delay = random(0, min(10 s, base * 2^attempt)), base 200 ms;
 *  - Retry-After in both forms (delta-seconds and HTTP-date) wins over the backoff, capped at 60 s;
 *  - 429 and 503 retry unless the problem says retryable=false; any other status retries only when the problem says
 *    retryable=true (409 request-in-progress, operation-in-progress);
 *  - a transport error or a timeout retries only a call that is safe to repeat: a read, a mutation that declares
 *    requestId in the contract, or one the caller gave an explicit requestId (C-073);
 *  - every sleep can be cancelled by the caller's AbortSignal.
 */
export const RETRY_BASE_MS = 200;
export const RETRY_CAP_MS = 10_000;
export const RETRY_AFTER_CAP_MS = 60_000;
/** Full-jitter exponential backoff for the given zero-based retry number. */
export function backoffMs(attempt, random = Math.random, baseMs = RETRY_BASE_MS, capMs = RETRY_CAP_MS) {
    const ceiling = Math.min(capMs, baseMs * 2 ** Math.min(attempt, 30));
    return Math.floor(random() * ceiling);
}
/** Parses Retry-After (delta-seconds or HTTP-date) to milliseconds, capped; undefined when absent or unusable. */
export function parseRetryAfter(value, nowMs = Date.now()) {
    if (value === null || value === undefined)
        return undefined;
    const text = String(value).trim();
    if (text === "")
        return undefined;
    let ms;
    if (/^\d+(\.\d+)?$/.test(text)) {
        ms = Number(text) * 1000;
    }
    else {
        const at = Date.parse(text);
        if (Number.isNaN(at))
            return undefined;
        ms = at - nowMs;
    }
    if (!Number.isFinite(ms))
        return undefined;
    return Math.min(RETRY_AFTER_CAP_MS, Math.max(0, Math.floor(ms)));
}
/** Sleeps for ms, rejecting with the signal's reason as soon as it aborts. */
export function sleepAbortable(ms, signal) {
    if (signal?.aborted)
        return Promise.reject(signal.reason ?? new Error("aborted"));
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            signal?.removeEventListener("abort", onAbort);
            resolve();
        }, ms);
        const onAbort = () => {
            clearTimeout(timer);
            reject(signal?.reason ?? new Error("aborted"));
        };
        signal?.addEventListener("abort", onAbort, { once: true });
    });
}
/** Whether a mutation may be sent again after an answer is lost: it declares requestId, or the caller gave one. */
export function isRepeatSafe(method, declaresRequestId, explicitRequestId) {
    return method === "GET" || method === "HEAD" || method === "OPTIONS" || declaresRequestId || explicitRequestId;
}
/** Whether an HTTP answer should be retried. `retryable` is the problem document's flag, when it has one. */
export function shouldRetryStatus(status, retryable) {
    if (status === 429 || status === 503)
        return retryable !== false;
    return retryable === true;
}
