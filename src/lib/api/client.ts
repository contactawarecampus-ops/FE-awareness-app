export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

type Json = Record<string, unknown> | unknown[] | null;

async function parseJson(res: Response): Promise<Json> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as Json;
  } catch {
    return null;
  }
}

function messageFromBody(body: Json, fallback: string): string {
  if (body && typeof body === "object" && !Array.isArray(body)) {
    const message = (body as { message?: unknown }).message;
    if (typeof message === "string") return message;
    if (
      message &&
      typeof message === "object" &&
      !Array.isArray(message) &&
      typeof (message as { message?: unknown }).message === "string"
    ) {
      return (message as { message: string }).message;
    }
    if (Array.isArray(message) && typeof message[0] === "string") {
      return message[0];
    }
  }
  return fallback;
}

function codeFromBody(body: Json): string | undefined {
  if (!body || typeof body !== "object" || Array.isArray(body)) return undefined;
  const record = body as { code?: unknown; message?: unknown };
  if (typeof record.code === "string") return record.code;
  if (
    record.message &&
    typeof record.message === "object" &&
    !Array.isArray(record.message) &&
    typeof (record.message as { code?: unknown }).code === "string"
  ) {
    return (record.message as { code: string }).code;
  }
  return undefined;
}

/**
 * Browser → Next.js BFF only. Tokens never touch localStorage / sessionStorage.
 */
export async function apiRequest<T>(
  path: string,
  init: {
    method?: string;
    body?: unknown;
    signal?: AbortSignal;
  } = {},
): Promise<T> {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const res = await fetch(normalized, {
    method: init.method ?? (init.body !== undefined ? "POST" : "GET"),
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      ...(init.body !== undefined
        ? { "Content-Type": "application/json" }
        : {}),
    },
    body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
    signal: init.signal,
    cache: "no-store",
  });

  const body = await parseJson(res);

  if (!res.ok) {
    throw new ApiError(
      messageFromBody(body, "Request failed"),
      res.status,
      codeFromBody(body),
    );
  }

  return body as T;
}

export const api = {
  get: <T>(path: string, signal?: AbortSignal) =>
    apiRequest<T>(path, { method: "GET", signal }),
  post: <T>(path: string, body?: unknown, signal?: AbortSignal) =>
    apiRequest<T>(path, { method: "POST", body, signal }),
  patch: <T>(path: string, body?: unknown, signal?: AbortSignal) =>
    apiRequest<T>(path, { method: "PATCH", body, signal }),
  delete: <T>(path: string, signal?: AbortSignal) =>
    apiRequest<T>(path, { method: "DELETE", signal }),
};
