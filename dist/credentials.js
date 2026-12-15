// SPDX-License-Identifier: Apache-2.0
/**
 * Credentials implementation for Egulu Cloud TypeScript SDK (ADR-0206 §4, ADR-0101, ADR-0705 §3).
 *
 * A service-account API key is a credential for exchange, never a bearer token (C-106; contract `auth:exchangeApiKey`): the key goes to
 * the exchange route once, the short-lived access token it returns is cached until shortly before it expires, and only that token is sent
 * to the API. The key, or a private key inside a key file, is never sent anywhere else.
 */
import * as fs from "node:fs";
/** The part of the lifetime that is kept in reserve: 60 s, or half of a short lifetime. */
const refreshAtFrom = (now, expiresInSeconds) => {
    const lifetime = expiresInSeconds > 0 ? expiresInSeconds : 600;
    return now + Math.max(lifetime - 60, lifetime / 2) * 1000;
};
const truthy = (value) => !!value && ["1", "true", "yes"].includes(value.trim().toLowerCase());
export class DefaultEguluCredential {
    staticToken;
    metadataUrl;
    fetchFn;
    now;
    cached;
    pending;
    constructor(options) {
        this.staticToken = options?.token;
        // The metadata endpoint exists only on a platform VM: it is probed when asked for, or when the environment says this is one (S15-19).
        this.metadataUrl =
            options?.metadataUrl ||
                process.env.PLAT_METADATA_URL ||
                (truthy(process.env.PLAT_ON_PLATFORM_VM) ? "http://169.254.169.254/metadata/v1/identity/token" : undefined);
        this.fetchFn = options?.fetch ?? ((...args) => fetch(...args));
        this.now = options?.now ?? (() => Date.now());
    }
    /** Whether the current token came from an exchange or the metadata endpoint, so asking again can give a different one. */
    get exchanged() {
        return this.cached !== undefined;
    }
    /** Drops an exchanged or fetched token, so the next call gets a new one (the client calls this on a 401). */
    invalidate() {
        this.cached = undefined;
    }
    /**
     * Resolves a bearer token. `baseUrl` is the API the token is for; a service-account key needs it for the exchange.
     * The result is cached until shortly before it expires; concurrent callers share one exchange.
     */
    async getToken(baseUrl) {
        // 1. Explicit static token
        if (this.staticToken && this.staticToken.trim()) {
            return this.staticToken.trim();
        }
        // 2. PLAT_ACCESS_TOKEN
        const envToken = process.env.PLAT_ACCESS_TOKEN;
        if (envToken && envToken.trim()) {
            return envToken.trim();
        }
        // 3. PLAT_FEDERATED_TOKEN_FILE (re-read each time: the platform rotates the file)
        const federatedPath = process.env.PLAT_FEDERATED_TOKEN_FILE;
        if (federatedPath && fs.existsSync(federatedPath)) {
            try {
                const fileContent = fs.readFileSync(federatedPath, "utf-8").trim();
                if (fileContent) {
                    return fileContent;
                }
            }
            catch {
                // Continue fallback chain
            }
        }
        if (this.cached && this.now() < this.cached.refreshAt) {
            return this.cached.token;
        }
        // 4. PLAT_SERVICE_ACCOUNT_KEY: exchanged once for a short-lived access token.
        const saKey = process.env.PLAT_SERVICE_ACCOUNT_KEY;
        if (saKey && saKey.trim()) {
            return this.shared(() => this.exchangeApiKey(apiKeyFrom(saKey), baseUrl));
        }
        // 5. Metadata endpoint, only where there is one.
        if (this.metadataUrl) {
            const fetched = await this.shared(() => this.fromMetadata(this.metadataUrl));
            if (fetched) {
                return fetched;
            }
        }
        // The CLI keeps its sign-in in the operating system's key store, not in a file the SDK could read (C-103).
        throw new Error("No credentials found (checked PLAT_ACCESS_TOKEN, PLAT_FEDERATED_TOKEN_FILE, PLAT_SERVICE_ACCOUNT_KEY and, on a platform VM, the metadata endpoint). Set PLAT_ACCESS_TOKEN, or PLAT_SERVICE_ACCOUNT_KEY to an API key.");
    }
    shared(make) {
        this.pending ??= make().finally(() => {
            this.pending = undefined;
        });
        return this.pending;
    }
    async exchangeApiKey(apiKey, baseUrl) {
        if (!baseUrl) {
            throw new Error("A service-account key is exchanged at the API: pass the client's baseUrl to getToken (the client does).");
        }
        const { hasControlChars, validateBaseUrl } = await import("./client.js");
        const validatedBase = validateBaseUrl(baseUrl);
        const res = await this.fetchFn(`${validatedBase}/v1/auth:exchangeApiKey`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ apiKey }),
            redirect: "error",
        });
        if (!res.ok) {
            // Never echo the key.
            throw new Error(`Exchanging the service-account API key failed: HTTP ${res.status}.`);
        }
        const json = (await res.json());
        if (!json.accessToken || hasControlChars(String(json.accessToken))) {
            throw new Error("Exchanging the service-account API key returned no valid accessToken.");
        }
        this.cached = { token: json.accessToken, refreshAt: refreshAtFrom(this.now(), json.expiresIn ?? 0) };
        return json.accessToken;
    }
    async fromMetadata(url) {
        try {
            const { hasControlChars, validateMetadataUrl } = await import("./client.js");
            const validatedUrl = validateMetadataUrl(url);
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 1000);
            const res = await this.fetchFn(validatedUrl, { method: "GET", headers: { Metadata: "true" }, signal: controller.signal, redirect: "error" });
            clearTimeout(timeoutId);
            if (res.ok) {
                const text = (await res.text()).trim();
                let token = text;
                let expiresIn = 0;
                try {
                    const json = JSON.parse(text);
                    token = String(json.access_token || json.token || "");
                    expiresIn = Number(json.expires_in ?? json.expiresIn ?? 0);
                }
                catch {
                    // The body is the token itself.
                }
                if (token && !hasControlChars(token)) {
                    this.cached = { token, refreshAt: refreshAtFrom(this.now(), expiresIn || 300) };
                    return token;
                }
            }
        }
        catch {
            // No metadata endpoint here.
        }
        return "";
    }
}
// The key itself: a bare "egl_…" credential, or a key file's JSON with the key in `key`, `apiKey` or `api_key`. A `private_key` or `token` field is
// never read: only the API key is exchanged, and nothing else is sent.
const apiKeyFrom = (value) => {
    const text = value.trim();
    try {
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === "object") {
            const key = parsed.key || parsed.apiKey || parsed.api_key;
            if (typeof key === "string" && key.trim()) {
                return key.trim();
            }
            throw new Error("PLAT_SERVICE_ACCOUNT_KEY is JSON without a key, apiKey or api_key field.");
        }
    }
    catch (e) {
        if (e instanceof SyntaxError) {
            return text;
        }
        throw e;
    }
    return text;
};
