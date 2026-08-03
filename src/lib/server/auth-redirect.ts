import { redirect } from "next/navigation";
import { shouldClearSessionOnStatus } from "@/lib/security/access-policy";

/**
 * Send the browser through a Route Handler that clears the httpOnly cookie,
 * then lands on login. (Server Components cannot call cookies().set().)
 *
 * Use only when the session is actually invalid (HTTP 401 / missing token).
 * Never call this for HTTP 403 (locked or unauthorized-for-resource).
 */
export function redirectToLogin(nextPath?: string): never {
  const params = new URLSearchParams();
  if (nextPath) params.set("next", nextPath);
  const qs = params.toString();
  redirect(`/api/auth/clear-session${qs ? `?${qs}` : ""}`);
}

/**
 * Stay authenticated and send the student to a safe in-app route
 * (e.g. after hitting a locked lesson via deep link).
 */
export function redirectAuthenticated(path: string): never {
  redirect(path);
}

/**
 * Standard gate after a failed student backendFetch in a Server Component.
 * - 401 → clear session + login (with return path)
 * - 403 → optional soft redirect (session kept); if omitted, caller renders UI
 * Returns whether the caller should keep rendering an error UI.
 */
export function applyStudentApiFailure(
  status: number,
  options: {
    nextPath: string;
    /** When set, 403 redirects here instead of returning for inline UI. */
    forbiddenRedirect?: string;
  },
): "render" {
  if (shouldClearSessionOnStatus(status)) {
    redirectToLogin(options.nextPath);
  }
  if (status === 403 && options.forbiddenRedirect) {
    redirectAuthenticated(options.forbiddenRedirect);
  }
  return "render";
}
