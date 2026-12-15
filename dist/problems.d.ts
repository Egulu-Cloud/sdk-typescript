// SPDX-License-Identifier: Apache-2.0
/**
 * RFC 9457 Problem Details error model (ADR-0102 §5, ADR-0705 §3).
 */
export interface ProblemFieldError {
    field?: string;
    reason?: string;
    message?: string;
}
export declare class ProblemError extends Error {
    readonly status: number;
    readonly code: string;
    readonly title: string;
    readonly detail?: string;
    readonly typeUri?: string;
    readonly instance?: string;
    readonly retryable: boolean;
    readonly requestId?: string;
    readonly traceId?: string;
    readonly errors: ProblemFieldError[];
    constructor(init: {
        status: number;
        code: string;
        title: string;
        detail?: string;
        typeUri?: string;
        instance?: string;
        retryable?: boolean;
        requestId?: string;
        traceId?: string;
        errors?: ProblemFieldError[];
    });
    static fromResponse(status: number, body: any, headers?: Headers | Record<string, string>): ProblemError;
}
