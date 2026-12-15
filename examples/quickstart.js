// SPDX-License-Identifier: Apache-2.0
/**
 * Minimal ESM quickstart example for egulu-sdk.
 *
 * Set PLAT_API (optional, defaults to https://api.egulu.cloud) and PLAT_ACCESS_TOKEN,
 * then run the compiled module from the package root:
 *   node examples/quickstart.js
 */
import { Client, DefaultEguluCredential } from "../dist/index.js";
export async function listLocations(baseUrl, token) {
    const credential = token ? new DefaultEguluCredential({ token }) : new DefaultEguluCredential();
    const client = new Client({
        baseUrl: baseUrl ?? process.env.PLAT_API ?? "https://api.egulu.cloud",
        credential,
    });
    return await client.locationsList();
}
if (import.meta.url === `file://${process.argv[1]}`) {
    const response = await listLocations();
    console.log(JSON.stringify(response, null, 2));
}
