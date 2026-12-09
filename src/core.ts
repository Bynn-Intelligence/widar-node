/** The hand-written core: configuration, the request, retries, files and uploads. */

import { createHash, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename, extname } from "node:path";

import { APIConnectionError, APITimeoutError, WidarError, errorFromResponse } from "./errors.js";
import { OPERATIONS } from "./operations.js";
import { VERSION } from "./version.js";

export const DEFAULT_BASE_URL = "https://api.widar.com";
export const DEFAULT_TIMEOUT = 60;
export const DEFAULT_MAX_RETRIES = 2;
const MAX_WAIT = 60;
const LOOPBACK = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);
const CONTENT_TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".heic": "image/heic",
  ".heif": "image/heif",
  ".tif": "image/tiff",
  ".tiff": "image/tiff",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".wav": "audio/wav",
  ".flac": "audio/flac",
  ".ogg": "audio/ogg",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
  ".txt": "text/plain",
  ".md": "text/markdown",
  ".c2pa": "application/c2pa",
  ".dng": "image/x-adobe-dng",
  ".jxl": "image/jxl",
  ".svg": "image/svg+xml",
  ".aac": "audio/aac",
  ".opus": "audio/opus",
  ".avi": "video/x-msvideo",
  ".markdown": "text/markdown",
  ".epub": "application/epub+zip",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".odt": "application/vnd.oasis.opendocument.text",
  ".ods": "application/vnd.oasis.opendocument.spreadsheet",
  ".odp": "application/vnd.oasis.opendocument.presentation",
  ".odg": "application/vnd.oasis.opendocument.graphics",
  ".oxps": "application/oxps",
};

/** The media type a file is sent as, by its extension. */
export const contentTypeOf = (path: string): string => CONTENT_TYPES[extname(path).toLowerCase()] ?? "application/octet-stream";

/** The parameters of a call: the query of a GET, a DELETE or a content call, the JSON body of any other. */
export type Params = Record<string, unknown>;

export interface RequestOptions {
  /** The key that makes a write safe to repeat; one is made for every write that has none. */
  idempotencyKey?: string;
  headers?: Record<string, string>;
  /** Seconds for each attempt. */
  timeout?: number;
  /**
   * A file's bytes, sent as the call's body as they are (a marking, a
   * verification of a file); the call's parameters then go in the query.
   */
  content?: Uint8Array;
  /** The media type `content` is sent as; application/octet-stream when not given. */
  contentType?: string;
}

export interface ClientOptions {
  /** A secret key; `WIDAR_API_KEY` when not given. */
  apiKey?: string;
  /** `WIDAR_BASE_URL` when not given, then https://api.widar.com. */
  baseUrl?: string;
  /** Seconds for each attempt, 60 by default. */
  timeout?: number;
  /** Attempts after the first, 2 by default. */
  maxRetries?: number;
  headers?: Record<string, string>;
  fetch?: typeof fetch;
}

/**
 * A file the API answered with: its bytes, type and name, and the answer's
 * headers (a marked file's ids: widar-mark-id, widar-manifest-id,
 * widar-timestamp-id), names in lower case.
 */
export class Download {
  readonly data: Uint8Array;
  readonly contentType: string;
  readonly fileName: string | null;
  readonly headers: Record<string, string>;
  constructor(data: Uint8Array, contentType: string, fileName: string | null, headers: Record<string, string> = {}) {
    this.data = data;
    this.contentType = contentType;
    this.fileName = fileName;
    this.headers = headers;
  }
}

/** An upload as `uploads.create` answers it: `upload_id` to name in a marking batch. */
export interface Upload {
  upload_id: string;
  url: string;
  method: string;
  headers: Record<string, string>;
  expires_at: string;
  [key: string]: unknown;
}

const env = (name: string): string | undefined => {
  const p = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  return p?.env?.[name] || undefined;
};

/** What stands in for an address that cannot be read, so cannot be cut. */
const WITHHELD = "[address withheld]";
// An address's scheme, authority and path, at its start.
const ADDRESS = /^([A-Za-z][A-Za-z0-9+.-]*):\/\/([^/?#]*)([^?#]*)/;
// A character no address holds: a space or a control character, a quote, a
// backslash (an escape in quoted text), and the others RFC 3986 leaves out.
const UNREADABLE = /[\x00-\x20\x7f"<>\\^`{|}]/;
const USERINFO = /^[A-Za-z0-9._~%!$&'()*+,;=:-]*$/;
const HOST = /^(?:\[[A-Za-z0-9:._~%-]*\]|[A-Za-z0-9._~%!$&'()*+,;=-]*)(?::[0-9]*)?$/;
const PATH = /^[A-Za-z0-9._~%!$&'()*+,;=:@/-]*$/;
// An address in an error's text: one already withheld; one in double quotes,
// read whole, escapes and all; one with a user, read to its last @ before its
// path, spaces and all; or one written as it is, up to a space, a quote or an
// angle bracket.
const URL_IN_TEXT = new RegExp(
  [
    String.raw`[A-Za-z][A-Za-z0-9+.-]*://\[address withheld\]`,
    String.raw`"[A-Za-z][A-Za-z0-9+.-]*://(?:[^"\\]|\\.)*"`,
    String.raw`[A-Za-z][A-Za-z0-9+.-]*://[^/?#"'<>\r\n]*@[^\s"'<>]*`,
    String.raw`[A-Za-z][A-Za-z0-9+.-]*://[^\s"'<>]*`,
  ].join("|"),
  "g",
);

/**
 * One address cut to its scheme, host and path: never its user, query or
 * fragment. An address that does not read as one (a space, a control
 * character or a second @ in it, a host or path no address has) is withheld
 * but for its scheme, since what in it is a user or a query cannot be told.
 */
function redactUrl(raw: string): string {
  const m = ADDRESS.exec(raw);
  if (!m) return WITHHELD;
  const [, scheme, authority, path] = m;
  const cut = `${scheme}://${WITHHELD}`;
  if (UNREADABLE.test(raw)) return cut;
  let host = authority;
  const at = authority.lastIndexOf("@");
  if (at >= 0) {
    if (!USERINFO.test(authority.slice(0, at))) return cut;
    host = authority.slice(at + 1);
  }
  if (!HOST.test(host) || !PATH.test(path)) return cut;
  return `${scheme}://${host}${path}`;
}

/**
 * `text` with every address in it cut as `redactUrl` cuts it: a signed
 * address's query (its signature), fragment and user never reach an error.
 */
const redactUrls = (text: string): string =>
  text.replace(URL_IN_TEXT, (m) => (m.startsWith('"') ? `"${redactUrl(m.slice(1, -1))}"` : redactUrl(m)));

export function checkBaseUrl(raw: string): string {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    throw new TypeError(`baseUrl is not an address: ${redactUrl(raw)}`);
  }
  if (u.protocol === "https:" || (u.protocol === "http:" && LOOPBACK.has(u.hostname))) return raw.replace(/\/+$/, "");
  throw new TypeError(`baseUrl must be https (http only on this machine), got ${redactUrl(raw)}`);
}

const queryValue = (v: unknown): string =>
  typeof v === "boolean" ? (v ? "true" : "false") : Array.isArray(v) ? v.map(queryValue).join(",") : typeof v === "object" ? JSON.stringify(v) : String(v);

const fileNameOf = (disposition: string | null): string | null => {
  if (!disposition) return null;
  for (const part of disposition.split(";")) {
    const p = part.trim();
    if (p.toLowerCase().startsWith("filename=")) return p.slice(9).trim().replace(/^"|"$/g, "");
  }
  return null;
};

function waitOf(headers: Headers | null, attempt: number): number {
  if (headers) {
    const ms = headers.get("retry-after-ms");
    if (ms && !Number.isNaN(Number(ms))) return Math.min(Math.max(Number(ms) / 1000, 0), MAX_WAIT);
    const ra = headers.get("retry-after");
    if (ra) {
      if (!Number.isNaN(Number(ra))) return Math.min(Math.max(Number(ra), 0), MAX_WAIT);
      const at = Date.parse(ra);
      if (!Number.isNaN(at)) return Math.min(Math.max((at - Date.now()) / 1000, 0), MAX_WAIT);
    }
  }
  const base = Math.min(0.5 * 2 ** attempt, 8);
  return base * (0.5 + Math.random() * 0.5);
}

function shouldRetry(status: number, headers: Headers): boolean {
  const mark = (headers.get("x-widar-should-retry") ?? "").toLowerCase();
  if (mark === "true") return true;
  if (mark === "false") return false;
  return status === 408 || status === 429 || status >= 500;
}

const sleep = (seconds: number) => new Promise((r) => setTimeout(r, seconds * 1000));

interface Answer {
  status: number;
  headers: Headers;
  body: Uint8Array;
}

export class Core {
  readonly apiKey: string | undefined;
  readonly baseUrl: string;
  readonly timeout: number;
  readonly maxRetries: number;
  readonly headers: Record<string, string>;
  private readonly fetcher: typeof fetch;

  constructor(options: ClientOptions = {}) {
    this.apiKey = options.apiKey || env("WIDAR_API_KEY");
    this.baseUrl = checkBaseUrl(options.baseUrl || env("WIDAR_BASE_URL") || DEFAULT_BASE_URL);
    this.timeout = options.timeout ?? DEFAULT_TIMEOUT;
    if (!(this.timeout > 0)) throw new TypeError("timeout must be above 0");
    this.maxRetries = options.maxRetries ?? DEFAULT_MAX_RETRIES;
    if (!Number.isInteger(this.maxRetries) || this.maxRetries < 0) throw new TypeError("maxRetries must be 0 or more");
    this.headers = { ...(options.headers ?? {}) };
    this.fetcher = options.fetch ?? fetch;
  }

  /** Calls one operation of the API by its id, `systems.get`. */
  async request(operation: string, path: string[] = [], params?: Params | null, options: RequestOptions = {}): Promise<any> {
    const op = (OPERATIONS as Record<string, readonly [string, string, readonly string[], boolean]>)[operation];
    if (!op) throw new TypeError(`no operation ${operation}`);
    const [method, template, names] = op;
    if (path.length !== names.length) throw new TypeError(`${operation} takes ${names.length} path parameters, got ${path.length}`);
    let urlPath = template;
    names.forEach((name, i) => {
      const v = path[i];
      if (v === undefined || v === null || String(v) === "") throw new TypeError(`${name} is required`);
      // a dot segment is folded away by URL parsers and a slash reaches
      // another route under the same key; no id holds either
      if (String(v) === "." || String(v) === ".." || /[\/\\]/.test(String(v))) throw new TypeError(`${name} is not an id: ${JSON.stringify(String(v))}`);
      urlPath = urlPath.replace(`{${name}}`, encodeURIComponent(String(v)).replace(/[!'()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase()));
    });
    const headers: Record<string, string> = { "User-Agent": `widar-node/${VERSION}` };
    if (this.apiKey) headers.Authorization = `Bearer ${this.apiKey}`;
    let url = this.baseUrl + urlPath;
    let body: string | Uint8Array | undefined;
    const content = options.content;
    if (content !== undefined && (method === "GET" || method === "DELETE")) throw new TypeError(`a ${method} call takes no content`);
    if (method === "GET" || method === "DELETE" || content !== undefined) {
      const q = new URLSearchParams();
      for (const [k, v] of Object.entries(params ?? {})) if (v !== null && v !== undefined) q.append(k, queryValue(v));
      const s = q.toString();
      if (s) url += `?${s}`;
      if (content !== undefined) {
        body = content;
        headers["Content-Type"] = options.contentType ?? "application/octet-stream";
      }
    } else {
      body = JSON.stringify(params ?? {});
      headers["Content-Type"] = "application/json";
    }
    if (method !== "GET") headers["Idempotency-Key"] = options.idempotencyKey ?? randomUUID();
    Object.assign(headers, this.headers, options.headers ?? {});
    const answer = await this.send(method, url, headers, body, options.timeout ?? this.timeout);
    return parse(answer);
  }

  private async attempt(method: string, url: string, headers: Record<string, string>, body: string | Uint8Array | undefined, seconds: number): Promise<Answer> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), seconds * 1000);
    try {
      const r = await this.fetcher(url, { method, headers, body: body as BodyInit | undefined, redirect: "manual", signal: controller.signal });
      const data = new Uint8Array(await r.arrayBuffer());
      return { status: r.status, headers: r.headers, body: data };
    } catch (e) {
      if (controller.signal.aborted) throw new APITimeoutError(`No answer within ${seconds} seconds.`, { cause: e });
      throw new APIConnectionError(`Could not reach the API: ${redactUrls(String((e as Error)?.message ?? e))}`, { cause: e });
    } finally {
      clearTimeout(timer);
    }
  }

  private async send(method: string, url: string, headers: Record<string, string>, body: string | Uint8Array | undefined, seconds: number): Promise<Answer> {
    for (let attempt = 0; ; attempt++) {
      let answer: Answer | null = null;
      let error: WidarError;
      let retry: boolean;
      try {
        answer = await this.attempt(method, url, headers, body, seconds);
        if (answer.status >= 200 && answer.status < 300) return answer;
        error = errorFromResponse(answer.status, answer.headers, new TextDecoder().decode(answer.body));
        retry = shouldRetry(answer.status, answer.headers);
      } catch (e) {
        if (!(e instanceof APIConnectionError)) throw e;
        error = e;
        retry = true;
      }
      if (retry && attempt < this.maxRetries) {
        await sleep(waitOf(answer?.headers ?? null, attempt));
        continue;
      }
      throw error;
    }
  }

  /**
   * Every item of a list, page after page, following `next_cursor`.
   *
   *     for await (const record of widar.autoPagingIter((p) => widar.markRecords.list(p), { limit: 200 })) { ... }
   *
   * It stops at the last page, after `maxPages` (throwing, with the cursor to
   * resume from), or when a page gives back the cursor it was asked with. A
   * refusal throws as the call does.
   */
  async *autoPagingIter(list: (params: Params) => Promise<any>, params: Params = {}, maxPages = 1000): AsyncGenerator<any> {
    if (maxPages < 1) throw new Error("maxPages must be 1 or more");
    const query: Params = { ...params };
    for (let n = 0; n < maxPages; n++) {
      const page = await list(query);
      if (Array.isArray(page)) {
        // an answer that is a plain list is the whole list
        yield* page;
        return;
      }
      if (!page || !Array.isArray(page.items)) return;
      yield* page.items;
      const cursor = page.next_cursor;
      if (!page.has_more || !cursor) return;
      if (cursor === query.cursor) throw new Error(`the list gave back the cursor ${cursor} it was asked with; stopped there`);
      query.cursor = cursor;
    }
    throw new Error(`stopped after ${maxPages} pages; resume with cursor ${String(query.cursor)}`);
  }

  private static async read(path: string): Promise<Uint8Array> {
    try {
      return new Uint8Array(await readFile(path));
    } catch (e) {
      throw new TypeError(`cannot read ${path}: ${(e as Error).message}`);
    }
  }

  /**
   * Marks, signs and timestamps one file (`markings.create`): its bytes are
   * sent as they are, `params` (`system` among them) in the query. Answers
   * the marked file as a `Download`, its ids in `headers`.
   */
  async markFile(path: string, params: Params = {}, options: RequestOptions = {}): Promise<any> {
    const content = await Core.read(path);
    return this.request("markings.create", [], params, { ...options, content, contentType: options.contentType ?? contentTypeOf(path) });
  }

  /** Verifies one file (`verifications.create`): its bytes sent as they are, `params` in the query. Answers the findings. */
  async verifyFile(path: string, params: Params = {}, options: RequestOptions = {}): Promise<any> {
    const content = await Core.read(path);
    return this.request("verifications.create", [], params, { ...options, content, contentType: options.contentType ?? contentTypeOf(path) });
  }

  /** Uploads one file and answers its upload: `upload_id` to name in a marking batch (purpose document, the default), a check of a large file (verification) or a long audio or video marking (marking). */
  async uploadFile(path: string, purpose = "document", options: { contentType?: string; fileName?: string } = {}): Promise<Upload> {
    const data = await Core.read(path);
    const file = {
      file_name: options.fileName ?? basename(path),
      content_type: options.contentType ?? contentTypeOf(path),
      byte_size: data.byteLength,
      checksum: createHash("md5").update(data).digest("base64"),
      sha256: createHash("sha256").update(data).digest("base64"),
    };
    const answer = await this.request("uploads.create", [], { purpose, files: [file] });
    const upload = answer.uploads[0] as Upload;
    await this.put(upload, data);
    return upload;
  }

  private async put(upload: Upload, data: Uint8Array): Promise<void> {
    let u: URL;
    try {
      u = new URL(upload.url);
    } catch {
      throw new WidarError("The upload address is not an address; nothing was sent.", { code: "upload_failed" });
    }
    if (!(u.protocol === "https:" || (u.protocol === "http:" && LOOPBACK.has(u.hostname)))) {
      throw new WidarError("The upload address is not https; nothing was sent.", { code: "upload_failed" });
    }
    for (let attempt = 0; ; attempt++) {
      let answer: Answer | null = null;
      let error: WidarError;
      let retry: boolean;
      try {
        answer = await this.attempt("PUT", upload.url, { ...(upload.headers ?? {}) }, data, this.timeout);
        if (answer.status >= 200 && answer.status < 300) return;
        error = new WidarError(`The storage refused the file (${answer.status}).`, { status: answer.status, code: "upload_failed" });
        retry = answer.status >= 500 || answer.status === 429;
      } catch (e) {
        if (!(e instanceof APIConnectionError)) throw e;
        error = new WidarError(`Could not reach the storage: ${redactUrls(e.message)}`, { code: "upload_failed", cause: e });
        retry = true;
      }
      if (retry && attempt < this.maxRetries) {
        await sleep(waitOf(answer?.headers ?? null, attempt));
        continue;
      }
      throw error;
    }
  }
}

function parse(answer: Answer): unknown {
  if (answer.status === 204 || answer.body.byteLength === 0) return null;
  const kind = (answer.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  if (kind === "application/json" || kind.endsWith("+json")) {
    try {
      return JSON.parse(new TextDecoder().decode(answer.body));
    } catch (e) {
      throw new WidarError(`The API answered ${answer.status} with a body that is not JSON.`, { status: answer.status, cause: e });
    }
  }
  const headers: Record<string, string> = {};
  answer.headers.forEach((value, name) => {
    headers[name.toLowerCase()] = value;
  });
  return new Download(answer.body, kind || "application/octet-stream", fileNameOf(answer.headers.get("content-disposition")), headers);
}

/** A group of operations, `client.systems`. */
export class Resource {
  protected readonly core: Core;
  constructor(core: Core) {
    this.core = core;
  }
  protected call(operation: string, path: string[], params?: Params | null, options?: RequestOptions): Promise<any> {
    return this.core.request(operation, path, params, options);
  }
}
