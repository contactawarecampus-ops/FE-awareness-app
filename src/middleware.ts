import { NextResponse, type NextRequest } from "next/server";
import {
  sanitizeLoginNextParam,
  safeCollegeNextPath,
  safeNextPath,
} from "@/lib/auth/routing";
import {
  COLLEGE_SESSION_COOKIE,
  SESSION_COOKIE,
} from "@/lib/security/constants";
import { looksLikeJwt } from "@/lib/security/jwt-shape";
import {
  isAdminPath,
  isAuthPage,
  isCollegeAuthPage,
  isCollegeConsolePath,
  isStudentProtectedPath,
} from "@/lib/security/routes";

function clearCookie(response: NextResponse, name: string) {
  response.cookies.set(name, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}

/** Strip or canonicalize unsafe `?next=` on login pages before HTML is served. */
function redirectIfUnsafeLoginNext(request: NextRequest): NextResponse | null {
  const { pathname } = request.nextUrl;
  const mode =
    pathname === "/login"
      ? ("student" as const)
      : pathname === "/college/login"
        ? ("college" as const)
        : null;
  if (!mode) return null;

  const raw = request.nextUrl.searchParams.get("next");
  const result = sanitizeLoginNextParam(raw, mode);
  if (result.action === "absent" || result.action === "keep") return null;

  const clean = request.nextUrl.clone();
  if (result.action === "strip") {
    clean.searchParams.delete("next");
  } else {
    clean.searchParams.set("next", result.next);
  }
  return NextResponse.redirect(clean);
}

export function middleware(request: NextRequest) {
  const unsafeNextRedirect = redirectIfUnsafeLoginNext(request);
  if (unsafeNextRedirect) return unsafeNextRedirect;

  const { pathname } = request.nextUrl;
  const studentRaw = request.cookies.get(SESSION_COOKIE)?.value;
  const collegeRaw = request.cookies.get(COLLEGE_SESSION_COOKIE)?.value;
  const studentOk = looksLikeJwt(studentRaw);
  const collegeOk = looksLikeJwt(collegeRaw);

  if (pathname === "/admin" || pathname === "/admin/") {
    const response = NextResponse.redirect(
      new URL("/college/platform", request.url),
    );
    return studentRaw && !studentOk
      ? clearCookie(response, SESSION_COOKIE)
      : response;
  }

  if (studentRaw && !studentOk) {
    if (
      isAdminPath(pathname) ||
      isCollegeConsolePath(pathname) ||
      isStudentProtectedPath(pathname)
    ) {
      const login = new URL(
        isCollegeConsolePath(pathname) ? "/college/login" : "/login",
        request.url,
      );
      if (isStudentProtectedPath(pathname)) {
        const next = safeNextPath(pathname);
        if (next) login.searchParams.set("next", next);
      }
      return clearCookie(NextResponse.redirect(login), SESSION_COOKIE);
    }
    return clearCookie(NextResponse.next(), SESSION_COOKIE);
  }

  if (collegeRaw && !collegeOk) {
    if (isCollegeConsolePath(pathname) || isCollegeAuthPage(pathname)) {
      const login = new URL("/college/login", request.url);
      return clearCookie(NextResponse.redirect(login), COLLEGE_SESSION_COOKIE);
    }
    return clearCookie(NextResponse.next(), COLLEGE_SESSION_COOKIE);
  }

  // Keep legacy admin prototypes inaccessible
  if (isAdminPath(pathname)) {
    if (!studentOk) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // College console — college staff cookie only
  if (isCollegeConsolePath(pathname)) {
    if (!collegeOk) {
      const login = new URL("/college/login", request.url);
      const next = safeCollegeNextPath(pathname);
      if (next) login.searchParams.set("next", next);
      return NextResponse.redirect(login);
    }
    // Student JWT must not access college console
    return NextResponse.next();
  }

  // College auth pages — redirect away if already staff-authenticated
  if (isCollegeAuthPage(pathname) && collegeOk) {
    return NextResponse.redirect(new URL("/college", request.url));
  }

  if (isStudentProtectedPath(pathname) && !studentOk) {
    const login = new URL("/login", request.url);
    const next = safeNextPath(pathname);
    if (next) login.searchParams.set("next", next);
    return NextResponse.redirect(login);
  }

  if (isAuthPage(pathname) && studentOk) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return response;
}

export const config = {
  matcher: [
    "/dashboard",
    "/dashboard/:path*",
    "/hub",
    "/hub/:path*",
    "/learn/:path*",
    "/onboarding/:path*",
    "/certificate/:path*",
    "/resources/:path*",
    "/ask/:path*",
    "/profile/:path*",
    "/login",
    "/register",
    "/invite/:path*",
    "/admin/:path*",
    "/college",
    "/college/:path*",
  ],
};
