// SPDX-License-Identifier: Apache-2.0
/**
 * Long-running operations and plan helpers (ADR-0102, ADR-0705 §3).
 */
import { validateCanonicalOperationName, validatePathSegment } from "./client.js";
import { ProblemError } from "./problems.js";
import { parseRetryAfter, sleepAbortable } from "./retry.js";
/** The failed Operation as the typed problem it carries, with its own status (C-156; S15-14). */
function operationError(error) {
    const status = typeof error?.status === "number" ? error.status : 500;
    return ProblemError.fromResponse(status, error);
}
export async function wait(client, operation, options) {
    if (typeof operation === "object" && operation !== null) {
        if (operation.done === true) {
            if (operation.error) {
                throw operationError(operation.error);
            }
            return operation.response ?? operation;
        }
    }
    const opName = typeof operation === "string" ? operation : operation?.name;
    if (!opName) {
        throw new Error("Invalid operation: missing name");
    }
    const { projectParts, encodedName } = validateCanonicalOperationName(opName);
    const maxAttempts = options?.maxAttempts ?? 30;
    const sleeper = options?.sleeper ?? ((ms) => sleepAbortable(ms, options?.signal));
    // A poll must end before the client's request timeout, or the client aborts it and the wait fails after the retries (about 90 s).
    const requestSeconds = Math.floor((typeof client?.timeoutMs === "number" ? client.timeoutMs : 30000) / 1000);
    const waitSeconds = options?.waitSeconds ?? Math.max(1, Math.min(25, requestSeconds - 5));
    let waitOpId = null;
    let params = {};
    if (projectParts) {
        waitOpId = "LocationOperations_wait";
        params = { project: projectParts.project, location: projectParts.location, operation: projectParts.operation, timeout: `${waitSeconds}s` };
    }
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        options?.signal?.throwIfAborted();
        const callOptions = { signal: options?.signal };
        let res;
        let retryAfterMs;
        if (waitOpId) {
            const answer = await callWithMeta(client, () => client.executeWithMeta(waitOpId, params, undefined, callOptions), () => client.execute(waitOpId, params, undefined, callOptions));
            res = answer.body;
            retryAfterMs = parseRetryAfter(answer.headers?.get?.("retry-after"));
        }
        else {
            const path = `/v1/${encodedName}:wait?timeout=${waitSeconds}s`;
            res = await client.executeRaw("POST", path, undefined, callOptions);
        }
        if (res && typeof res === "object") {
            if (res.done === true) {
                if (res.error) {
                    throw operationError(res.error);
                }
                return res.response ?? res;
            }
            // Retry-After is a header; a body field is read only as a fallback for servers that echo it.
            let delayMs = retryAfterMs ?? 1000;
            if (retryAfterMs === undefined && typeof res.retryAfter === "number" && res.retryAfter > 0) {
                delayMs = res.retryAfter * 1000;
            }
            await sleeper(delayMs);
        }
        else {
            await sleeper(1000);
        }
    }
    throw new Error(`Operation '${opName}' did not complete within ${maxAttempts} attempts.`);
}
// Clients built before executeWithMeta (test doubles) only have execute.
async function callWithMeta(client, withMeta, plain) {
    if (typeof client.executeWithMeta === "function") {
        return withMeta();
    }
    return { body: await plain() };
}
export async function createPlan(client, project, location, changes, options) {
    validatePathSegment(project, "project");
    validatePathSegment(location, "location");
    const params = { project, location };
    if (options?.planId)
        params.planId = options.planId;
    if (options?.validateOnly)
        params.validateOnly = true;
    if (options?.requestId)
        params.requestId = options.requestId;
    return client.execute("Plans_create", params, { changes }, options);
}
export async function applyPlan(client, project, location, planId, digest, options) {
    validatePathSegment(project, "project");
    validatePathSegment(location, "location");
    validatePathSegment(planId, "plan");
    const params = { project, location, plan: planId };
    if (options?.requestId)
        params.requestId = options.requestId;
    const body = digest ? { digest } : {};
    return client.execute("Plans_apply", params, body, options);
}
