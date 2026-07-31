import { NextResponse } from "next/server";
import { safeNextPath } from "@/lib/auth/routing";
import { clearSessionCookie } from "@/lib/server/session";

export const runtime = "nodejs";

/**
 * Clears the httpOnly session cookie then sends the browser to login.
 * Used when Server Components detect 401 — they cannot mutate cookies directly.
 */
export async function GET(request: Request) {
  await clearSessionCookie();
  const { searchParams } = new URL(request.url);
  const next = safeNextPath(searchParams.get("next"));
  const login = new URL("/login", request.url);
  if (next) login.searchParams.set("next", next);
  return NextResponse.redirect(login);
}
