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

export function safeNextPath(next: string | null | undefined): string | null {
  if (!next) return null;

  let decoded: string;
  try {
    decoded = decodeURIComponent(next.trim());
  } catch {
    return null;
  }

  if (!decoded.startsWith("/") || decoded.startsWith("//")) return null;
  if (decoded.includes("://") || decoded.includes("\\") || decoded.includes("@")) {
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
  if (decoded.includes("://") || decoded.includes("\\") || decoded.includes("@")) {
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
