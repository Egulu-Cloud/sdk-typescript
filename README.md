# Egulu Cloud TypeScript SDK (`egulu-sdk`)

Use the Egulu API from Node.js or TypeScript. The package includes ESM modules and type declarations and has no runtime dependencies.

## Install

```sh
npm install https://github.com/Egulu-Cloud/sdk-typescript/releases/download/v0.1.0/egulu-sdk-0.1.0.tgz
```

## Quickstart

```js
import { Client, DefaultEguluCredential } from "egulu-sdk";

const client = new Client({
  baseUrl: process.env.PLAT_API ?? "https://api.egulu.cloud",
  credential: new DefaultEguluCredential(),
});

const locations = await client.locationsList();
console.log(locations);
```

See `examples/quickstart.js` for a complete runnable example.

## Pagination and operations

- `client.paginate("Instances_list", { project, location })` is an async generator over every item following `nextPageToken`; `paginateAll` collects them.
- `wait(client, operation)` polls `:wait` respecting `Retry-After` until the long-running operation finishes.
- API errors raise `ProblemError` (RFC 9457) with `.status` and `.code`.

## Licence

Licensed under the Apache License, Version 2.0 (`Apache-2.0`). See `LICENSE`.

## Downloads and support

[Version 0.1.0](https://github.com/Egulu-Cloud/sdk-typescript/releases/tag/v0.1.0) includes SHA-256 checksums and a software bill of materials. Download the assets and SHA256SUMS into one directory and run `sha256sum -c SHA256SUMS` on Linux to check the files.

[Developer guide](https://egulu.cloud/developers) · [API reference](https://docs.egulu.cloud/api/) · [Report a problem](https://github.com/Egulu-Cloud/sdk-typescript/issues) · [Private support](https://egulu.cloud/contact)

Keep tokens, personal information and project data out of public issues.
