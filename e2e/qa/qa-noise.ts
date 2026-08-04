/** Shared filters so local tooling / expected auth probes don't pollute QA reports. */

export function isIgnorableConsoleError(text: string): boolean {
  // Cursor/VS Code Console Ninja injects a local websocket blocked by CSP.
  if (/Console Ninja/i.test(text)) return true;
  if (
    /Content Security Policy/i.test(text) &&
    /ws:\/\/127\.0\.0\.1:\d+/i.test(text)
  ) {
    return true;
  }
  // Generic Chrome resource-fail lines without a URL are noisy; prefer network monitor.
  if (/Failed to load resource:.*status of 401/i.test(text)) return true;
  if (/Failed to load resource:.*status of 403/i.test(text)) return true;
  if (/Failed to load resource:.*status of 404/i.test(text)) return true;
  return false;
}

export function isExpectedHttpFailure(url: string, status: number): boolean {
  if (status === 401) {
    // Session probes and cross-portal denial are intentional.
    return (
      url.includes("/api/auth/") ||
      url.includes("/api/college/auth/") ||
      url.includes("/api/student/") ||
      url.includes("/api/college/")
    );
  }
  if (status === 403) {
    // Locked lessons / role gates.
    return url.includes("/api/");
  }
  if (status === 404) {
    return (
      url.includes("this-route-should-not-exist") ||
      url.includes("qa-probe-missing") ||
      /\/favicon\.ico(?:\?|$)/i.test(url) ||
      /\/apple-touch-icon/i.test(url)
    );
  }
  return false;
}

export function isIgnorableRequestFailure(url: string, failure: string): boolean {
  // Navigations cancel in-flight fetches (incl. dashboard on logout).
  if (failure.includes("ERR_ABORTED")) return true;
  if (failure.includes("net::ERR_ABORTED")) return true;
  if (url.includes("_rsc=")) return true;
  return false;
}

/** Password hashing makes auth endpoints legitimately slower than CRUD APIs. */
export function isNotableSlowApi(
  url: string,
  durationMs: number | undefined,
): boolean {
  if (durationMs === undefined || !url.includes("/api/")) return false;
  const authHeavy =
    /\/api\/(?:auth|college\/auth)\/(?:register|login|forgot-password|reset-password)/i.test(
      url,
    );
  const threshold = authHeavy ? 5000 : 2500;
  return durationMs > threshold;
}
