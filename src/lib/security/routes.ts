import { SESSION_COOKIE } from "@/lib/security/constants";

export { SESSION_COOKIE };

export const STUDENT_PROTECTED_PREFIXES = [
  "/dashboard",
  "/learn",
  "/hub",
  "/onboarding",
  "/certificate",
  "/resources",
  "/ask",
  "/profile",
] as const;

export const AUTH_PAGES = ["/login", "/register", "/invite/accept"] as const;

export const COLLEGE_AUTH_PAGES = [
  "/college/login",
  "/college/forgot-password",
  "/college/reset-password",
] as const;

/** Platform admin — still deny-by-default */
export const ADMIN_PREFIXES = ["/admin"] as const;

/** College console (excludes auth pages) */
export const COLLEGE_CONSOLE_PREFIX = "/college";

export function isStudentProtectedPath(pathname: string): boolean {
  return STUDENT_PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function isAuthPage(pathname: string): boolean {
  return AUTH_PAGES.some(
    (page) => pathname === page || pathname.startsWith(`${page}/`),
  );
}

export function isCollegeAuthPage(pathname: string): boolean {
  return COLLEGE_AUTH_PAGES.some(
    (page) => pathname === page || pathname.startsWith(`${page}/`),
  );
}

export function isAdminPath(pathname: string): boolean {
  return ADMIN_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function isCollegeConsolePath(pathname: string): boolean {
  if (isCollegeAuthPage(pathname)) return false;
  return (
    pathname === COLLEGE_CONSOLE_PREFIX ||
    pathname.startsWith(`${COLLEGE_CONSOLE_PREFIX}/`)
  );
}

/** @deprecated use isAdminPath / isCollegeConsolePath */
export function isStaffPath(pathname: string): boolean {
  return isAdminPath(pathname) || isCollegeConsolePath(pathname) || isCollegeAuthPage(pathname);
}
