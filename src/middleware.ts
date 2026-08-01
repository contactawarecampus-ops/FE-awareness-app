import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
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

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const studentRaw = request.cookies.get(SESSION_COOKIE)?.value;
  const collegeRaw = request.cookies.get(COLLEGE_SESSION_COOKIE)?.value;
  const studentOk = looksLikeJwt(studentRaw);
  const collegeOk = looksLikeJwt(collegeRaw);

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
        login.searchParams.set("next", pathname);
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

  // Platform admin — still deny everyone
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
      login.searchParams.set("next", pathname);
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
    login.searchParams.set("next", pathname);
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
    "/learn/:path*",
    "/onboarding/:path*",
    "/certificate/:path*",
    "/resources/:path*",
    "/ask/:path*",
    "/profile/:path*",
    "/login",
    "/register",
    "/admin/:path*",
    "/college",
    "/college/:path*",
  ],
};
