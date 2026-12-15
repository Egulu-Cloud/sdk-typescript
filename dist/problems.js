// SPDX-License-Identifier: Apache-2.0
/**
 * RFC 9457 Problem Details error model (ADR-0102 §5, ADR-0705 §3).
 */
export class ProblemError extends Error {
    status;
    code;
    title;
    detail;
    typeUri;
    instance;
    retryable;
    requestId;
    traceId;
    errors;
    constructor(init) {
        const msg = `[${init.code}] ${init.detail || init.title} (status: ${init.status})`;
        super(msg);
        this.name = "ProblemError";
        this.status = init.status;
        this.code = init.code || "internal";
        this.title = init.title || "Error";
        this.detail = init.detail;
        this.typeUri = init.typeUri || `https://api.egulu.cloud/problems/${this.code}`;
        this.instance = init.instance;
        this.retryable = Boolean(init.retryable);
        this.requestId = init.requestId;
        this.traceId = init.traceId;
        this.errors = init.errors || [];
    }
    static fromResponse(status, body, headers) {
        let parsed = {};
        if (typeof body === "string") {
            try {
                parsed = JSON.parse(body);
            }
            catch {
                parsed = { detail: body };
            }
        }
        else if (body && typeof body === "object") {
            parsed = body;
        }
        let reqId = parsed.requestId;
        if (!reqId && headers) {
            if (typeof headers.get === "function") {
                reqId = headers.get("x-request-id") || headers.get("request-id");
            }
            else {
                const h = headers;
                reqId = h["x-request-id"] || h["X-Request-Id"] || h["request-id"];
            }
        }
        const code = parsed.code || defaultCodeForStatus(status);
        const title = parsed.title || defaultTitleForStatus(status);
        const retryable = parsed.retryable ?? (status === 429 || status === 503);
        return new ProblemError({
            status,
            code,
            title,
            detail: parsed.detail,
            typeUri: parsed.type,
            instance: parsed.instance,
            retryable,
            requestId: reqId,
            traceId: parsed.traceId,
            errors: parsed.errors,
        });
    }
}
function defaultCodeForStatus(status) {
    const map = {
        400: "invalid-argument",
        401: "unauthenticated",
        402: "spend-cap-reached",
        403: "permission-denied",
        404: "not-found",
        409: "already-exists",
        412: "failed-precondition",
        422: "request-id-reused",
        429: "rate-limited",
        500: "internal",
        501: "not-implemented",
        503: "unavailable",
        504: "deadline-exceeded",
    };
    return map[status] || "internal";
}
function defaultTitleForStatus(status) {
    const map = {
        400: "Bad Request",
        401: "Unauthenticated",
        402: "Payment Required",
        403: "Permission Denied",
        404: "Not Found",
        409: "Conflict",
        412: "Precondition Failed",
        422: "Unprocessable Entity",
        429: "Too Many Requests",
        500: "Internal Server Error",
        501: "Not Implemented",
        503: "Service Unavailable",
        504: "Gateway Timeout",
    };
    return map[status] || "Error";
}
