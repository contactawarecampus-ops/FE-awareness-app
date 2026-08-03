import type { PublicStudent } from "@/lib/api/types";

/** Where to send a student after auth, based on onboarding progress. */
export function postAuthDestination(student: PublicStudent): string {
  if (!student.privacyContractAccepted) {
    return "/onboarding/privacy";
  }
  if (!student.onboardingCompleted) {
    return "/onboarding/language";
  }
  return "/dashboard";
}

export type NextSanitizeMode = "student" | "college";

export type NextSanitizeResult =
  | { action: "absent" }
  | { action: "keep"; next: string }
  | { action: "replace"; next: string }
  | { action: "strip" };

/**
 * Decide how to treat a `?next=` value on login pages.
 * Unsafe values are stripped from the URL (not merely ignored on submit).
 */
export function sanitizeLoginNextParam(
  raw: string | null | undefined,
  mode: NextSanitizeMode,
): NextSanitizeResult {
  if (raw === null || raw === undefined || raw === "") {
    return { action: "absent" };
  }

  const safe =
    mode === "student" ? safeNextPath(raw) : safeCollegeNextPath(raw);

  if (!safe) {
    return { action: "strip" };
  }

  // Canonicalize encoding / accidental variants so the address bar matches policy
  if (raw === safe) {
    return { action: "keep", next: safe };
  }
  return { action: "replace", next: safe };
}

export function safeNextPath(next: string | null | undefined): string | null {
  if (!next) return null;

  let decoded: string;
  try {
    decoded = decodeURIComponent(next.trim());
  } catch {
    return null;
  }

  if (!decoded.startsWith("/") || decoded.startsWith("//")) return null;
  if (
    decoded.includes("://") ||
    decoded.includes("\\") ||
    decoded.includes("@")
  ) {
    return null;
  }
  if (/[\0\r\n\t]/.test(decoded)) return null;
  if (decoded.includes("//")) return null;
  // Path only — no query/hash smuggling
  if (decoded.includes("?") || decoded.includes("#")) return null;
  if (!/^\/[A-Za-z0-9/_-]*$/.test(decoded)) return null;

  if (decoded === "/admin" || decoded.startsWith("/admin/")) return null;
  if (decoded === "/college" || decoded.startsWith("/college/")) return null;
  return decoded;
}

/** Safe next path for college staff login */
export function safeCollegeNextPath(
  next: string | null | undefined,
): string | null {
  if (!next) return null;

  let decoded: string;
  try {
    decoded = decodeURIComponent(next.trim());
  } catch {
    return null;
  }

  if (!decoded.startsWith("/") || decoded.startsWith("//")) return null;
  if (
    decoded.includes("://") ||
    decoded.includes("\\") ||
    decoded.includes("@")
  ) {
    return null;
  }
  if (/[\0\r\n\t]/.test(decoded)) return null;
  if (decoded.includes("//")) return null;
  if (decoded.includes("?") || decoded.includes("#")) return null;
  if (!/^\/[A-Za-z0-9/_-]*$/.test(decoded)) return null;

  if (decoded === "/college" || decoded.startsWith("/college/")) {
    if (
      decoded.startsWith("/college/login") ||
      decoded.startsWith("/college/forgot-password") ||
      decoded.startsWith("/college/reset-password")
    ) {
      return null;
    }
    return decoded;
  }
  return null;
}
