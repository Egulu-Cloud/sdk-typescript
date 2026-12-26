<img src="./logo.png" width="104" alt="Egulu Cloud">

# Egulu Cloud SDK for TypeScript

[![Release v0.1.0](docs/release.svg)](https://github.com/Egulu-Cloud/sdk-typescript/releases/tag/v0.1.0) [![Node.js · 20+](docs/runtime.svg)](#install) [![Apache License 2.0](docs/license.svg)](LICENSE)

Query the Egulu API from Node.js and page through resources with an async iterator. The package includes TypeScript declarations.

[**Install**](#install) &nbsp; · &nbsp; [First request](#list-available-locations) &nbsp; · &nbsp; [Documentation](https://egulu.cloud/developers) &nbsp; · &nbsp; [API reference](https://docs.egulu.cloud/api/) &nbsp; · &nbsp; [Issues](https://github.com/Egulu-Cloud/sdk-typescript/issues)

[![TYPESCRIPT example — const result = await client.locationsList();](docs/example.png)](#list-available-locations)

## Install

Use Node.js 20 or later. Install [@egulu/sdk from npm](https://www.npmjs.com/package/@egulu/sdk). The SDK includes TypeScript declarations and has no runtime dependencies.

```sh
npm install @egulu/sdk
```

With pnpm, run `pnpm add @egulu/sdk`. With Yarn, run `yarn add @egulu/sdk`.

## List available locations

Supply a short-lived Egulu access token through the `PLAT_ACCESS_TOKEN` environment variable in the process running the example. Keep the token out of source files and logs.

Save the following as `locations.mjs`. The same imports work in a TypeScript project configured for ES modules.

```js
import { Client, DefaultEguluCredential } from "@egulu/sdk";

const client = new Client({
  baseUrl: "https://api.egulu.cloud",
  credential: new DefaultEguluCredential(),
});

const result = await client.locationsList();
console.log(JSON.stringify(result, null, 2));
```

Run `node locations.mjs`. The response includes a `locations` array. This request creates no resources. A [runnable example](examples/quickstart.js) is also included in the repository.

## Read results one page at a time

If you have an existing project, the async iterator below follows page tokens for you. Add it after the client initialization above and substitute your project and location.

```js
const scope = { project: "my-project", location: "fi-hel1" };
for await (const instance of client.paginate("Instances_list", scope)) {
  console.log(instance.name);
}
```

Use `paginateAll` when you need the entire collection in memory. API failures raise `ProblemError`. Inspect `status` and `code` to distinguish an expired token from an access or configuration problem. Keep the client and its credentials in server-side code.

## Releases and support

The [v0.1.0 release](https://github.com/Egulu-Cloud/sdk-typescript/releases/tag/v0.1.0) includes [SHA-256 checksums](SHA256SUMS) and software bills of materials in SPDX format. This project uses the [Apache License 2.0](LICENSE).

- [Report a client issue](https://github.com/Egulu-Cloud/sdk-typescript/issues) with your SDK version and Node.js version. Include a minimal example using sample data.
- For help with your account or project, email [support@egulu.cloud](mailto:support@egulu.cloud).
- Report vulnerabilities privately to [security@egulu.cloud](mailto:security@egulu.cloud). Keep tokens, personal information and project details out of public issues.

[Contributing](CONTRIBUTING.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [Egulu Cloud](https://egulu.cloud/)
