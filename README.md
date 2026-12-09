# widar for TypeScript and JavaScript

The widar API from TypeScript and JavaScript: mark your outputs with an invisible watermark and a signed C2PA credential, verify them, and do everything else the console does. One method for each call of the API, typed errors, retries that are safe to repeat, and files sent as they are.

Node 20 or later.

```
npm install @widar.com/sdk
```

## Mark a file

Set `WIDAR_API_KEY` to a secret key from the console, under Developers. A test key (`wd_test_`) works in test mode: free, with test certificates and test timestamps that no validator trusts. Use a secret key on your server only, never in a browser or an app.

Each output is marked for one of your systems, the generative AI system or product that made it.

```ts
import { writeFile } from "node:fs/promises";
import { Widar } from "@widar.com/sdk";

const widar = new Widar(); // reads WIDAR_API_KEY
const marked = await widar.markFile("image.png", { system: "sys_0193f6b8e1a47c2d9b3f5a6e7d8c9b0a" });
await writeFile("image.marked.png", marked.data);
console.log(marked.headers["widar-mark-id"]);
```

The answer is the marked file: an invisible watermark, a signed C2PA credential and a timestamp, in one call. Its ids come back as headers: `widar-mark-id` (the mark record), `widar-manifest-id` and `widar-timestamp-id`. The file's bytes are sent as they are, with their media type, and the parameters go in the query. widar keeps a record of what was marked (hashes and metadata), never the file.

## Verify a file

```ts
const verification = await widar.verifyFile("image.marked.png", { scope: "own" });
for (const finding of verification.findings) console.log(finding);
```

The answer is the verification: its findings, one for each widar watermark, C2PA credential or other mark looked for, each found or not, with who signed it and when. A finding is never a verdict, and "no mark found" never means a person made the file. `scope` is `own` (your systems, the default) or `all`.

## Every call of the API

Each call is a method on its resource. The ids in the path come first, in order; an id that is empty, `.` or `..`, or holds a slash, is refused before anything is sent. Every other parameter goes in one map: the query of a `GET` or a `DELETE`, the JSON body of any other call. The answer is the API's JSON exactly as it was sent, numbers and empty objects included.

```ts
const systems = await widar.systems.list({ limit: 20 });
const domain = await widar.domains.create(
  { name: "example.com" },
  { idempotencyKey: "domain-example-com" },
);
console.log(domain.challenges);
```

A new domain answers its challenges: a DNS TXT record or a file on the domain, which widar checks until the domain is validated. The calls and their parameters are listed at https://widar.com/docs, one page for each resource.

## Every page of a list

A list answers `{ object: "list", items, has_more, next_cursor }`. `autoPagingIter` follows `next_cursor` to the last page:

```ts
for await (const record of widar.autoPagingIter((p) => widar.markRecords.list(p), { limit: 200 })) {
  console.log(record.id, record.content_type);
}
```

It stops at the last page, after 1,000 pages (throwing, with the cursor to resume from), or when a page gives back the cursor it was asked with.

## Errors

```ts
import { NotFoundError, WidarError } from "@widar.com/sdk";

try {
  await widar.systems.get("sys_0193f6b8e1a47c2d9b3f5a6e7d8c9b0a");
} catch (e) {
  if (e instanceof NotFoundError) console.log("no such system");
  else if (e instanceof WidarError) console.log(e.status, e.code, e.requestId);
  else throw e;
}
```

| Answer | Error |
|---|---|
| `400` | `BadRequestError` |
| `401` | `AuthenticationError` |
| `402` | `InsufficientCreditError` |
| `403` | `PermissionDeniedError` |
| `404` | `NotFoundError` |
| `409` | `ConflictError` |
| `413` | `RequestTooLargeError` |
| `422` | `ValidationError`, with `issues` |
| `429` | `RateLimitError`, with `retry_after` |
| `503` | `ServiceUnavailableError`, with `retry_after` |
| Any other `5xx` | `ServerError` |
| No answer | `APIConnectionError`, or `APITimeoutError` |

Every error carries the API's `status`, `code`, `message`, `request_id`, `doc_url`, `issues` and `details`. The code is stable, so decide on it. Quote the request id when you write to support.

## Retries and idempotency keys

A call is tried up to three times: after a `408`, a `429`, any `5xx`, a timeout or a lost connection. The client waits as long as the API asks (`Retry-After`), up to a minute, and otherwise about half a second, then a second. It never tries a `400`, `401`, `402`, `403`, `404`, `409` or `422` again.

Every write carries an `Idempotency-Key` header, the same one on each try, so a call is never done twice. The client makes one when you pass none.

Redirects are never followed, and the address must be `https` (plain `http` only on your own machine), so the key never travels unencrypted.

## The client

`new Widar({ apiKey, baseUrl, timeout, maxRetries, headers, fetch })`. Every setting is optional: the key falls back to `WIDAR_API_KEY`, the address to `WIDAR_BASE_URL`, then `https://api.widar.com`. Each try may take 60 seconds, with 2 retries.

Files: `markFile(path, params)`, `verifyFile(path, params)`, `uploadFile(path, purpose)` (`document` by default, `verification` or `marking`); any call takes a file's bytes as `{ content, contentType }` in its options. A file answers a `Download` with `data`, `contentType`, `fileName` and `headers`.

Any route by its id or its path: `request(operationId, path, params, options)`.

## Documentation

Every call, with its parameters, its answer and an example in each language: https://widar.com/docs. This SDK and its siblings: https://widar.com/docs/sdks.

## Support

Write to support@widar.com, with the request id of the call when you have one. Report a security issue to security@widar.com, as `SECURITY.md` says.

## Licence

Apache-2.0. See `LICENSE`.
