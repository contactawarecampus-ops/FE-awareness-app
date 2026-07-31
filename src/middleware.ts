import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/security/constants";
import { looksLikeJwt } from "@/lib/security/jwt-shape";
import {
  isAuthPage,
  isStaffPath,
  isStudentProtectedPath,
} from "@/lib/security/routes";

function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const raw = request.cookies.get(SESSION_COOKIE)?.value;
  const authenticated = looksLikeJwt(raw);

  // Garbage / truncated cookies must not fake a session or block login
  if (raw && !authenticated) {
    if (isStaffPath(pathname) || isStudentProtectedPath(pathname)) {
      const login = new URL("/login", request.url);
      if (isStudentProtectedPath(pathname)) {
        login.searchParams.set("next", pathname);
      }
      return clearSessionCookie(NextResponse.redirect(login));
    }
    return clearSessionCookie(NextResponse.next());
  }

  // Deny-by-default for staff UIs until role-based access exists
  if (isStaffPath(pathname)) {
    if (!authenticated) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.redirect(new URL("/learn", request.url));
  }

  if (isStudentProtectedPath(pathname) && !authenticated) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  if (isAuthPage(pathname) && authenticated) {
    return NextResponse.redirect(new URL("/learn", request.url));
  }

  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return response;
}

export const config = {
  matcher: [
    "/learn/:path*",
    "/onboarding/:path*",
    "/certificate/:path*",
    "/resources/:path*",
    "/ask/:path*",
    "/profile/:path*",
    "/login",
    "/register",
    "/admin/:path*",
    "/college/:path*",
  ],
};
