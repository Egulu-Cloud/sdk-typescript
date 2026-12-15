// SPDX-License-Identifier: Apache-2.0
/**
 * Main client for Egulu Cloud TypeScript SDK (ADR-0705 §3, ADR-0102, ADR-0206).
 */
import { DefaultEguluCredential } from "./credentials.js";
import { GeneratedClientBase, OPERATIONS } from "./generated_client.js";
import { wait, createPlan, applyPlan } from "./operations.js";
import { paginate } from "./pagination.js";
import { ProblemError } from "./problems.js";
import { backoffMs, isRepeatSafe, parseRetryAfter, shouldRetryStatus, sleepAbortable } from "./retry.js";
const PROJECT_LRO_RE = /^projects\/([a-z0-9-]+)\/locations\/([a-z0-9-]+)\/operations\/([A-Za-z0-9._-]+)$/;
const SCOPED_LRO_RE = /^(organizations|locations)\/([a-z0-9-]+)\/operations\/([A-Za-z0-9._-]+)$/;
export function hasControlChars(value) {
    for (let i = 0; i < value.length; i++) {
        const code = value.charCodeAt(i);
        if (code < 0x20 || code === 0x7f) {
            return true;
        }
    }
    return false;
}
export function isLoopbackHostname(hostname) {
    const lower = hostname.toLowerCase();
    return (lower === "localhost" ||
        lower === "127.0.0.1" ||
        lower === "[::1]" ||
        lower === "::1" ||
        /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(lower));
}
export function validateBaseUrl(rawUrl) {
    if (typeof rawUrl !== "string" || !rawUrl.trim() || hasControlChars(rawUrl)) {
        throw new Error("Invalid baseUrl: must be a non-empty URL without control characters.");
    }
    const cleaned = rawUrl.trim().replace(/\/+$/, "");
    let parsed;
    try {
        parsed = new URL(cleaned);
    }
    catch {
        throw new Error("Invalid baseUrl: expected absolute https:// URL.");
    }
    if ((parsed.protocol !== "https:" && parsed.protocol !== "http:") || !parsed.hostname) {
        throw new Error("Invalid baseUrl: must use https:// (or loopback http://).");
    }
    if (parsed.username || parsed.password || parsed.search || parsed.hash) {
        throw new Error("Invalid baseUrl: must not contain credentials, query parameters, or hash fragments.");
    }
    if (parsed.protocol === "http:" && !isLoopbackHostname(parsed.hostname)) {
        throw new Error("Insecure baseUrl: http:// is allowed only for loopback addresses; use https://.");
    }
    return cleaned;
}
export function validateMetadataUrl(rawUrl) {
    if (typeof rawUrl !== "string" || !rawUrl.trim() || hasControlChars(rawUrl)) {
        throw new Error("Invalid metadataUrl.");
    }
    const cleaned = rawUrl.trim();
    const parsed = new URL(cleaned);
    if ((parsed.protocol !== "https:" && parsed.protocol !== "http:") || !parsed.hostname) {
        throw new Error("Invalid metadataUrl protocol.");
    }
    if (parsed.username || parsed.password || parsed.hash) {
        throw new Error("Invalid metadataUrl components.");
    }
    if (parsed.protocol === "http:" && !(isLoopbackHostname(parsed.hostname) || parsed.hostname === "169.254.169.254")) {
        throw new Error("Insecure metadataUrl: http:// is allowed only for 169.254.169.254 or loopback.");
    }
    return cleaned;
}
export function validatePathSegment(value, name = "segment") {
    const text = value === undefined || value === null ? "" : String(value);
    if (!text || !text.trim() || text === "." || text === ".." || text.includes("/") || text.includes("\\") || hasControlChars(text)) {
        throw new Error(`Invalid path parameter '${name}': disallowed segment.`);
    }
    let decoded;
    try {
        decoded = decodeURIComponent(text);
    }
    catch {
        throw new Error(`Invalid path parameter '${name}': malformed encoding.`);
    }
    if (!decoded || !decoded.trim() || decoded === "." || decoded === ".." || decoded.includes("/") || decoded.includes("\\") || hasControlChars(decoded)) {
        throw new Error(`Invalid path parameter '${name}': disallowed encoded segment.`);
    }
    return encodeURIComponent(text);
}
export function validateRawPath(path) {
    if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//") || path.includes("\\") || path.includes("#") || hasControlChars(path)) {
        throw new Error("Invalid API path: expected a single-slash relative path without backslashes, fragments, or control characters.");
    }
    const routeOnly = path.split("?", 1)[0];
    for (const seg of routeOnly.slice(1).split("/")) {
        if (!seg || seg === "." || seg === "..") {
            throw new Error("Invalid API path: empty or dot-traversal segments are not allowed.");
        }
        let decoded;
        try {
            decoded = decodeURIComponent(seg);
        }
        catch {
            throw new Error("Invalid API path: malformed percent-encoding.");
        }
        if (!decoded || decoded === "." || decoded === ".." || decoded.includes("/") || decoded.includes("\\") || hasControlChars(decoded)) {
            throw new Error("Invalid API path: encoded traversal or slash segments are not allowed.");
        }
    }
    return path;
}
export function validateCanonicalOperationName(opName) {
    if (typeof opName !== "string" || !opName || hasControlChars(opName)) {
        throw new Error("Invalid operation: expected canonical operation resource name.");
    }
    const projMatch = PROJECT_LRO_RE.exec(opName);
    if (projMatch) {
        const [, project, location, operation] = projMatch;
        if (operation === "." || operation === "..") {
            throw new Error("Invalid operation: dot segments are not allowed.");
        }
        return {
            projectParts: { project, location, operation },
            encodedName: `projects/${encodeURIComponent(project)}/locations/${encodeURIComponent(location)}/operations/${encodeURIComponent(operation)}`,
        };
    }
    const scopedMatch = SCOPED_LRO_RE.exec(opName);
    if (scopedMatch) {
        const [, scope, scopeId, operation] = scopedMatch;
        if (operation === "." || operation === "..") {
            throw new Error("Invalid operation: dot segments are not allowed.");
        }
        return {
            encodedName: `${scope}/${encodeURIComponent(scopeId)}/operations/${encodeURIComponent(operation)}`,
        };
    }
    throw new Error(`Invalid non-canonical operation name: '${opName}'`);
}
function validateHeaderValue(name, value) {
    if (hasControlChars(value)) {
        throw new Error(`Header '${name}' must not contain control characters.`);
    }
    return value;
}
export class EguluClient extends GeneratedClientBase {
    baseUrl;
    credential;
    timeoutMs;
    constructor(config) {
        super();
        this.baseUrl = validateBaseUrl(config?.baseUrl || "https://api.egulu.cloud");
        this.credential = config?.credential || new DefaultEguluCredential();
        this.timeoutMs = config?.timeoutMs || 30000;
    }
    async execute(operationId, params, body, options) {
        return (await this.executeWithMeta(operationId, params, body, options)).body;
    }
    /** Like execute, but also returns the status and headers (the wait helpers need Retry-After). */
    async executeWithMeta(operationId, params, body, options) {
        const meta = OPERATIONS[operationId];
        if (!meta) {
            throw new Error(`Unknown OpenAPI operation: ${operationId}`);
        }
        const method = meta.method;
        const allParams = { ...(params || {}) };
        // Auto-generate requestId / Idempotency-Key for mutating calls if not supplied
        const explicitRequestId = Boolean(options?.requestId || allParams.requestId);
        let requestId = options?.requestId || allParams.requestId;
        if (!requestId && ["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
            requestId = `req-${crypto.randomUUID()}`;
        }
        if (requestId) {
            validateHeaderValue("X-Request-Id", String(requestId));
            allParams.requestId = requestId;
        }
        if (options?.validateOnly) {
            allParams.validateOnly = true;
        }
        // Each parameter goes where the contract puts it (C-155): path, header or query.
        let path = meta.path;
        const pathParamNames = new Set();
        const headerParams = new Map();
        const headerNames = new Map();
        for (const p of meta.parameters) {
            if (p.in === "path") {
                pathParamNames.add(p.name);
                if (p.name in allParams) {
                    const val = validatePathSegment(allParams[p.name], p.name);
                    path = path.replace(`{${p.name}}`, val);
                }
                else {
                    throw new Error(`Missing required path parameter '${p.name}' for ${operationId}`);
                }
            }
            else if (p.in === "header") {
                headerNames.set(p.name.toLowerCase(), p.name);
            }
        }
        const query = new URLSearchParams();
        for (const [k, v] of Object.entries(allParams)) {
            if (pathParamNames.has(k) || v === undefined || v === null)
                continue;
            const headerName = headerNames.get(k.toLowerCase());
            if (headerName !== undefined) {
                headerParams.set(headerName, validateHeaderValue(headerName, String(v)));
            }
            else {
                query.append(k, String(v));
            }
        }
        const queryString = query.toString();
        const url = queryString ? `${this.baseUrl}${path}?${queryString}` : `${this.baseUrl}${path}`;
        const headers = {
            Accept: "application/json, application/problem+json",
            "User-Agent": "Egulu-TypeScript-SDK/0.1.0",
        };
        for (const [name, value] of headerParams) {
            headers[name] = value;
        }
        if (options?.ifMatch) {
            headers["If-Match"] = validateHeaderValue("If-Match", options.ifMatch);
        }
        if (requestId) {
            headers["X-Request-Id"] = String(requestId);
            headers["Idempotency-Key"] = String(requestId);
        }
        let reqBody;
        if (body !== undefined && body !== null) {
            headers["Content-Type"] = "application/json";
            reqBody = JSON.stringify(body);
        }
        else if (["POST", "PUT", "PATCH"].includes(method) && meta.hasBody) {
            headers["Content-Type"] = "application/json";
            reqBody = "{}";
        }
        return this.send(method, url, headers, reqBody, isRepeatSafe(method, declaresRequestId(meta) || meta.path.endsWith(":wait"), explicitRequestId), options);
    }
    /** Sends a request to a path the generated table does not list, with the same retry policy (reads only retry transport errors). */
    async executeRaw(method, path, body, options) {
        validateRawPath(path);
        const verb = method.toUpperCase();
        const headers = {
            Accept: "application/json, application/problem+json",
            "User-Agent": "Egulu-TypeScript-SDK/0.1.0",
        };
        let reqBody;
        if (body !== undefined && body !== null) {
            headers["Content-Type"] = "application/json";
            reqBody = JSON.stringify(body);
        }
        const requestId = options?.requestId;
        if (requestId) {
            validateHeaderValue("X-Request-Id", requestId);
            headers["X-Request-Id"] = requestId;
            headers["Idempotency-Key"] = requestId;
        }
        if (options?.ifMatch) {
            headers["If-Match"] = validateHeaderValue("If-Match", options.ifMatch);
        }
        const safe = isRepeatSafe(verb, false, Boolean(requestId));
        return (await this.send(verb, `${this.baseUrl}${path}`, headers, reqBody, safe, options)).body;
    }
    async send(method, url, headers, reqBody, repeatSafe, options) {
        const pinnedBase = validateBaseUrl(this.baseUrl);
        const baseParsed = new URL(pinnedBase);
        const targetParsed = new URL(url);
        if (targetParsed.protocol !== baseParsed.protocol || targetParsed.host.toLowerCase() !== baseParsed.host.toLowerCase()) {
            throw new Error("Refusing to send authenticated request to an unpinned origin.");
        }
        const token = await this.credential.getToken(pinnedBase);
        if (token) {
            validateHeaderValue("Authorization", token);
            headers["Authorization"] = `Bearer ${token}`;
        }
        let reauthenticated = false;
        const maxRetries = options?.maxRetries ?? 2;
        const retryDelayMs = options?.retryDelayMs ?? 200;
        const random = options?.random ?? Math.random;
        const perAttemptMs = options?.timeoutMs ?? this.timeoutMs;
        const sleeper = options?.sleeper ?? ((ms) => sleepAbortable(ms, options?.signal));
        // Retry loop with requestId reuse across retries
        for (let attempt = 0;; attempt++) {
            options?.signal?.throwIfAborted();
            // One timer for the whole attempt, body included: a stalled body no longer outlives it.
            const attemptSignal = AbortSignal.timeout(perAttemptMs);
            const signal = options?.signal ? AbortSignal.any([options.signal, attemptSignal]) : attemptSignal;
            let res;
            let text;
            try {
                res = await fetch(url, { method, headers, body: reqBody, signal, redirect: "error" });
                text = await res.text();
            }
            catch (err) {
                if (options?.signal?.aborted) {
                    throw err;
                }
                // No answer: the call may or may not have been applied, so only a repeat-safe call goes again.
                if (repeatSafe && attempt < maxRetries) {
                    await sleeper(backoffMs(attempt, random, retryDelayMs));
                    continue;
                }
                throw err;
            }
            let jsonBody = null;
            if (text) {
                try {
                    jsonBody = JSON.parse(text);
                }
                catch {
                    jsonBody = text;
                }
            }
            if (!res.ok) {
                // C-106: an exchanged token the server no longer accepts is exchanged again, once, and the call is repeated with the new one.
                if (res.status === 401 && !reauthenticated && this.credential.exchanged) {
                    reauthenticated = true;
                    this.credential.invalidate();
                    headers["Authorization"] = `Bearer ${await this.credential.getToken(this.baseUrl)}`;
                    attempt--;
                    continue;
                }
                const retryable = typeof jsonBody === "object" && jsonBody !== null ? jsonBody.retryable : undefined;
                if (attempt < maxRetries && shouldRetryStatus(res.status, retryable)) {
                    const hinted = parseRetryAfter(res.headers.get("retry-after"));
                    await sleeper(hinted ?? backoffMs(attempt, random, retryDelayMs));
                    continue;
                }
                throw ProblemError.fromResponse(res.status, jsonBody, res.headers);
            }
            return { status: res.status, headers: res.headers, body: res.status === 204 ? {} : (jsonBody ?? {}) };
        }
    }
    /** Every item of a list operation, following nextPageToken (AIP-158). */
    paginate(operationId, params, options) {
        return paginate((pageToken) => this.execute(operationId, { ...(params ?? {}), ...(pageToken ? { pageToken } : {}) }, undefined, { signal: options?.signal }), options);
    }
    async wait(operation, options) {
        return wait(this, operation, options);
    }
    async createPlan(project, location, changes, options) {
        return createPlan(this, project, location, changes, options);
    }
    async applyPlan(project, location, planId, digest, options) {
        return applyPlan(this, project, location, planId, digest, options);
    }
}
/** Whether the contract lets this call carry a requestId (so a repeat is deduplicated by the server). */
function declaresRequestId(meta) {
    return meta.parameters.some((p) => p.name === "requestId" || p.name.toLowerCase() === "idempotency-key");
}
// Alias for Client
export const Client = EguluClient;
