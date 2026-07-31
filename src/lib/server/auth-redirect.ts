import { redirect } from "next/navigation";

/**
 * Send the browser through a Route Handler that clears the httpOnly cookie,
 * then lands on login. (Server Components cannot call cookies().set().)
 */
export function redirectToLogin(nextPath?: string): never {
  const params = new URLSearchParams();
  if (nextPath) params.set("next", nextPath);
  const qs = params.toString();
  redirect(`/api/auth/clear-session${qs ? `?${qs}` : ""}`);
}
