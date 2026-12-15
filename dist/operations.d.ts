// SPDX-License-Identifier: Apache-2.0
/**
 * Long-running operations and plan helpers (ADR-0102, ADR-0705 §3).
 */
export interface WaitOptions {
    /** Most polls (default 30). Each poll holds the server up to `waitSeconds`. */
    maxAttempts?: number;
    sleeper?: (ms: number) => Promise<void>;
    /** How long one poll may hold the request on the server; default is 5 s under the client's request timeout, at most 25 s. */
    waitSeconds?: number;
    /** Cancels the wait and its sleeps. */
    signal?: AbortSignal;
}
export interface PlanChange {
    method: string;
    name?: string;
    parent?: string;
    body?: any;
    updateMask?: string;
}
export declare function wait(client: any, operation: string | {
    name: string;
    done?: boolean;
    response?: any;
    error?: any;
}, options?: WaitOptions): Promise<any>;
export declare function createPlan(client: any, project: string, location: string, changes: PlanChange[], options?: {
    planId?: string;
    validateOnly?: boolean;
    requestId?: string;
}): Promise<any>;
export declare function applyPlan(client: any, project: string, location: string, planId: string, digest?: string, options?: {
    requestId?: string;
}): Promise<any>;
