/** Every error the SDK throws: one base class, one class a kind of answer. */

export interface ErrorFields {
  status?: number | null;
  code?: string | null;
  requestId?: string | null;
  docUrl?: string | null;
  issues?: unknown[] | null;
  details?: Record<string, unknown> | null;
  retryAfter?: number | null;
  body?: unknown;
  cause?: unknown;
}

/** The base of every error. `status` is null when no answer came. */
export class WidarError extends Error {
  readonly status: number | null;
  readonly code: string | null;
  readonly requestId: string | null;
  readonly docUrl: string | null;
  readonly issues: unknown[] | null;
  readonly details: Record<string, unknown> | null;
  readonly retryAfter: number | null;
  readonly body: unknown;

  constructor(message: string, fields: ErrorFields = {}) {
    super(message, fields.cause === undefined ? undefined : { cause: fields.cause });
    this.name = new.target.name;
    this.status = fields.status ?? null;
    this.code = fields.code ?? null;
    this.requestId = fields.requestId ?? null;
    this.docUrl = fields.docUrl ?? null;
    this.issues = fields.issues ?? null;
    this.details = fields.details ?? null;
    this.retryAfter = fields.retryAfter ?? null;
    this.body = fields.body;
  }
}

/** 400: the call is not well formed. */
export class BadRequestError extends WidarError {}
/** 401: no key, or a key the API does not accept. */
export class AuthenticationError extends WidarError {}
/** 402: the workspace has nothing left to pay with. */
export class InsufficientCreditError extends WidarError {}
/** 403: the key or its workspace may not make this call. */
export class PermissionDeniedError extends WidarError {}
/** 404: no such object in this workspace and mode. */
export class NotFoundError extends WidarError {}
/** 409: the object is not in a state that allows the call. */
export class ConflictError extends WidarError {}
/** 413: the body or the file is too large. */
export class RequestTooLargeError extends WidarError {}
/** 422: a value does not fit; `issues` says which. */
export class ValidationError extends WidarError {}
/** 429: too many calls; wait `retryAfter` seconds. */
export class RateLimitError extends WidarError {}
/** 503: not now; wait `retryAfter` seconds. */
export class ServiceUnavailableError extends WidarError {}
/** Any other 5xx. */
export class ServerError extends WidarError {}
/** The API could not be reached; no answer came. */
export class APIConnectionError extends WidarError {}
/** No answer came within the timeout. */
export class APITimeoutError extends APIConnectionError {}

const BY_STATUS: Record<number, typeof WidarError> = {
  400: BadRequestError,
  401: AuthenticationError,
  402: InsufficientCreditError,
  403: PermissionDeniedError,
  404: NotFoundError,
  409: ConflictError,
  413: RequestTooLargeError,
  422: ValidationError,
  429: RateLimitError,
  503: ServiceUnavailableError,
};

export function retryAfterOf(headers: Headers): number | null {
  const ms = headers.get("retry-after-ms");
  if (ms && !Number.isNaN(Number(ms))) return Number(ms) / 1000;
  const ra = headers.get("retry-after");
  if (ra && !Number.isNaN(Number(ra))) return Number(ra);
  return null;
}

export function errorFromResponse(status: number, headers: Headers, text: string): WidarError {
  const Kind = BY_STATUS[status] ?? (status >= 500 ? ServerError : WidarError);
  let body: unknown = undefined;
  try {
    body = text ? JSON.parse(text) : undefined;
  } catch {
    body = undefined;
  }
  const requestId = headers.get("x-request-id") ?? headers.get("x-widar-request-id");
  const retryAfter = retryAfterOf(headers);
  const err = body && typeof body === "object" ? (body as { error?: unknown }).error : undefined;
  if (!err || typeof err !== "object") {
    return new Kind(`The API answered ${status} with no error body.`, { status, requestId, retryAfter, body });
  }
  const e = err as Record<string, unknown>;
  return new Kind(typeof e.message === "string" ? e.message : "", {
    status,
    code: typeof e.code === "string" ? e.code : null,
    requestId,
    docUrl: typeof e.doc_url === "string" ? e.doc_url : null,
    issues: Array.isArray(e.issues) ? e.issues : null,
    details: e.details && typeof e.details === "object" ? (e.details as Record<string, unknown>) : null,
    retryAfter,
    body,
  });
}
