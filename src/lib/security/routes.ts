import { SESSION_COOKIE } from "@/lib/security/constants";

export { SESSION_COOKIE };

export const STUDENT_PROTECTED_PREFIXES = [
  "/learn",
  "/onboarding",
  "/certificate",
  "/resources",
  "/ask",
  "/profile",
] as const;

export const AUTH_PAGES = ["/login", "/register"] as const;

/** Admin / college surfaces — deny by default until real RBAC ships */
export const STAFF_PREFIXES = ["/admin", "/college"] as const;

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

export function isStaffPath(pathname: string): boolean {
  return STAFF_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
