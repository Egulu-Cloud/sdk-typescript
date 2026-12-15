// SPDX-License-Identifier: Apache-2.0
/**
 * Main client for Egulu Cloud TypeScript SDK (ADR-0705 §3, ADR-0102, ADR-0206).
 */
import { DefaultEguluCredential } from "./credentials.ts";
import { GeneratedClientBase, type RequestOptions } from "./generated_client.ts";
import { type PlanChange, type WaitOptions } from "./operations.ts";
import { type PaginateOptions } from "./pagination.ts";
export interface ClientConfig {
    baseUrl?: string;
    credential?: DefaultEguluCredential;
    timeoutMs?: number;
}
/** What one call answered with: the parsed body plus the status and headers (Retry-After, ETag, Location). */
export interface ApiResponse {
    status: number;
    headers: Headers;
    body: any;
}
export declare function hasControlChars(value: string): boolean;
export declare function isLoopbackHostname(hostname: string): boolean;
export declare function validateBaseUrl(rawUrl: string): string;
export declare function validateMetadataUrl(rawUrl: string): string;
export declare function validatePathSegment(value: unknown, name?: string): string;
export declare function validateRawPath(path: string): string;
export declare function validateCanonicalOperationName(opName: string): {
    projectParts?: {
        project: string;
        location: string;
        operation: string;
    };
    encodedName: string;
};
export declare class EguluClient extends GeneratedClientBase {
    readonly baseUrl: string;
    readonly credential: DefaultEguluCredential;
    readonly timeoutMs: number;
    constructor(config?: ClientConfig);
    execute(operationId: string, params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<any>;
    /** Like execute, but also returns the status and headers (the wait helpers need Retry-After). */
    executeWithMeta(operationId: string, params?: Record<string, any>, body?: any, options?: RequestOptions): Promise<ApiResponse>;
    /** Sends a request to a path the generated table does not list, with the same retry policy (reads only retry transport errors). */
    executeRaw(method: string, path: string, body?: any, options?: RequestOptions): Promise<any>;
    private send;
    /** Every item of a list operation, following nextPageToken (AIP-158). */
    paginate(operationId: string, params?: Record<string, any>, options?: PaginateOptions): AsyncGenerator<any, void, undefined>;
    wait(operation: string | {
        name: string;
        done?: boolean;
        response?: any;
        error?: any;
    }, options?: WaitOptions): Promise<any>;
    createPlan(project: string, location: string, changes: PlanChange[], options?: {
        planId?: string;
        validateOnly?: boolean;
        requestId?: string;
    }): Promise<any>;
    applyPlan(project: string, location: string, planId: string, digest?: string, options?: {
        requestId?: string;
    }): Promise<any>;
}
export declare const Client: typeof EguluClient;
