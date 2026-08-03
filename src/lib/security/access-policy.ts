/**
 * Pure student access decisions — keep Server Components and BFF aligned.
 * Only HTTP 401 means the session is invalid and should be cleared.
 * HTTP 403 means the user is authenticated but not allowed yet (e.g. locked lesson).
 */

export type AccessKind =
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "other";

export function classifyHttpAccess(status: number): AccessKind {
  if (status === 401) return "unauthorized";
  if (status === 403) return "forbidden";
  if (status === 404) return "not_found";
  return "other";
}

/** Session cookie must only be cleared on Unauthorized — never on Forbidden. */
export function shouldClearSessionOnStatus(status: number): boolean {
  return classifyHttpAccess(status) === "unauthorized";
}

export function defaultMessageForStatus(status: number): string {
  switch (classifyHttpAccess(status)) {
    case "unauthorized":
      return "Please sign in to continue.";
    case "forbidden":
      return "This content is locked. Finish earlier lessons to unlock it.";
    case "not_found":
      return "Not found.";
    default:
      if (status === 429) return "Too many requests. Please wait and try again.";
      if (status >= 500) return "Something went wrong. Please try again.";
      return "Request could not be completed.";
  }
}
