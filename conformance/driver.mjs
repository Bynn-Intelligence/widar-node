// The conformance driver: one case a line in, one result a line out. Run by
// conformance/runner/run.py; it calls the generated methods themselves,
// `client.systems.get(...)`.
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";

import { Download, Widar, WidarError, OPERATIONS } from "../dist/index.js";

const camel = (s) => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());

const makeClient = (c = {}) =>
  new Widar({
    apiKey: c.api_key ?? undefined,
    baseUrl: c.base_url ?? undefined,
    timeout: c.timeout ?? undefined,
    maxRetries: c.max_retries ?? undefined,
    headers: c.headers ?? undefined,
  });

const invoke = (client, call) => {
  const path = call.path ?? [];
  const o = call.options ?? {};
  const options = { idempotencyKey: o.idempotency_key ?? undefined, headers: o.headers ?? undefined };
  if (o.content_file) {
    options.content = new Uint8Array(readFileSync(o.content_file));
    options.contentType = o.content_type ?? undefined;
  }
  const known = OPERATIONS[call.operation];
  if (!known || known[2].length !== path.length) return client.request(call.operation, path, call.params, options);
  const [resource, verb] = call.operation.split(".");
  return client[camel(resource)][camel(verb)](...path, call.params, options);
};

const encode = (v) =>
  v instanceof Download
    ? { kind: "binary", base64: Buffer.from(v.data).toString("base64"), content_type: v.contentType, file_name: v.fileName, headers: v.headers }
    : { kind: "json", value: v ?? null };

const run = async (c) => {
  const client = makeClient(c.client);
  if (c.helper) {
    if (c.helper.name === "upload_file") return encode(await client.uploadFile(c.helper.path, c.helper.purpose ?? "document"));
    if (c.helper.name === "mark_file") return encode(await client.markFile(c.helper.path, c.helper.params ?? {}));
    if (c.helper.name === "verify_file") return encode(await client.verifyFile(c.helper.path, c.helper.params ?? {}));
    throw new TypeError(`unknown helper ${c.helper.name}`);
  }
  let result;
  for (let i = 0; i < (c.call.repeat ?? 1); i++) result = await invoke(client, c.call);
  return encode(result);
};

const rl = createInterface({ input: process.stdin });
for await (const line of rl) {
  const c = JSON.parse(line);
  let out;
  try {
    out = { ok: true, ...(await run(c)) };
  } catch (e) {
    if (e instanceof WidarError) {
      out = { ok: false, error: { class: e.name, is_base: true, status: e.status, code: e.code, message: e.message, request_id: e.requestId, doc_url: e.docUrl, retry_after: e.retryAfter, issues: e.issues, details: e.details } };
    } else if (e instanceof TypeError) {
      out = { ok: false, error: { class: "ArgumentError", message: e.message } };
    } else {
      out = { ok: false, error: { class: "Unexpected", message: String(e?.stack ?? e) } };
    }
  }
  out.id = c.id;
  process.stdout.write(JSON.stringify(out) + "\n");
}
