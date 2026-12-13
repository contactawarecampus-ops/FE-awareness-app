import "server-only";

import { defaultMessageForStatus } from "@/lib/security/access-policy";

/**
 * Server-only Nest base URL. Never import this into client components.
 */
export function getBackendBaseUrl(): string {
  const raw = process.env.API_URL?.trim();
  if (!raw) {
    throw new Error("API_URL is not configured");
  }
  return raw.replace(/\/$/, "");
}

export type BackendResult<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; message: string; details?: unknown };

/**
 * Call the Nest API from a Route Handler / Server Component.
 * Never forwards unknown headers from the browser (SSRF / header injection).
 */
export async function backendFetch<T = unknown>(
  path: string,
  init: {
    method?: string;
    body?: unknown;
    token?: string | null;
    searchParams?: Record<string, string | undefined>;
  } = {},
): Promise<BackendResult<T>> {
  const base = getBackendBaseUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${base}${normalized}`);

  if (init.searchParams) {
    for (const [key, value] of Object.entries(init.searchParams)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, value);
      }
    }
  }

  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (init.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (init.token) {
    headers.Authorization = `Bearer ${init.token}`;
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: init.method ?? (init.body !== undefined ? "POST" : "GET"),
      headers,
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
      cache: "no-store",
    });
  } catch (error) {
    console.error("AwareCampus service request failed:", {
      url,
      method: init.method ?? (init.body !== undefined ? "POST" : "GET"),
      error,
    });

    return {
      ok: false,
      status: 502,
      message: "Unable to reach the AwareCampus service. Try again shortly.",
    };
  }

  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text) as unknown;
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    const message = extractSafeMessage(payload, response.status);
    return { ok: false, status: response.status, message, details: payload };
  }

  return { ok: true, status: response.status, data: payload as T };
}

function extractSafeMessage(payload: unknown, status: number): string {
  if (
    payload &&
    typeof payload === "object" &&
    "message" in payload &&
    typeof (payload as { message: unknown }).message === "string"
  ) {
    return (payload as { message: string }).message;
  }
  if (
    payload &&
    typeof payload === "object" &&
    "message" in payload &&
    (payload as { message: unknown }).message &&
    typeof (payload as { message: unknown }).message === "object" &&
    !Array.isArray((payload as { message: unknown }).message) &&
    typeof (
      (payload as { message: { message?: unknown } }).message as {
        message?: unknown;
      }
    ).message === "string"
  ) {
    return (payload as { message: { message: string } }).message.message;
  }
  if (
    payload &&
    typeof payload === "object" &&
    "message" in payload &&
    Array.isArray((payload as { message: unknown }).message)
  ) {
    const parts = (payload as { message: unknown[] }).message.filter(
      (part): part is string => typeof part === "string",
    );
    if (parts[0]) return parts[0];
  }

  return defaultMessageForStatus(status);
}
