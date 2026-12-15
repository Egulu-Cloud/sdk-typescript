// SPDX-License-Identifier: Apache-2.0
/**
 * Credentials implementation for Egulu Cloud TypeScript SDK (ADR-0206 §4, ADR-0101, ADR-0705 §3).
 *
 * A service-account API key is a credential for exchange, never a bearer token (C-106; contract `auth:exchangeApiKey`): the key goes to
 * the exchange route once, the short-lived access token it returns is cached until shortly before it expires, and only that token is sent
 * to the API. The key, or a private key inside a key file, is never sent anywhere else.
 */
export interface CredentialOptions {
    token?: string;
    metadataUrl?: string;
    /** Replaces the global fetch (tests). */
    fetch?: typeof fetch;
    /** Replaces the clock, in milliseconds since the epoch (tests). */
    now?: () => number;
}
export declare class DefaultEguluCredential {
    private readonly staticToken?;
    private readonly metadataUrl?;
    private readonly fetchFn;
    private readonly now;
    private cached?;
    private pending?;
    constructor(options?: CredentialOptions);
    /** Whether the current token came from an exchange or the metadata endpoint, so asking again can give a different one. */
    get exchanged(): boolean;
    /** Drops an exchanged or fetched token, so the next call gets a new one (the client calls this on a 401). */
    invalidate(): void;
    /**
     * Resolves a bearer token. `baseUrl` is the API the token is for; a service-account key needs it for the exchange.
     * The result is cached until shortly before it expires; concurrent callers share one exchange.
     */
    getToken(baseUrl?: string): Promise<string>;
    private shared;
    private exchangeApiKey;
    private fromMetadata;
}
