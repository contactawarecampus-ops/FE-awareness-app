import { CERT_CODE_PATTERN } from "@/lib/security/constants";

export type DashboardCertificate = {
  earned: boolean;
  code: string | null;
};

/**
 * Defensively parse dashboard certificate payload.
 * Never treats earned=true without a valid AC-YYYY-###### code.
 */
export function resolveDashboardCertificate(
  raw: unknown,
): DashboardCertificate {
  if (!raw || typeof raw !== "object") {
    return { earned: false, code: null };
  }
  const record = raw as Record<string, unknown>;
  const codeRaw = typeof record.code === "string" ? record.code.trim() : "";
  const code =
    codeRaw && CERT_CODE_PATTERN.test(codeRaw) ? codeRaw.toUpperCase() : null;
  const earned = record.earned === true && Boolean(code);
  return { earned, code: earned ? code : null };
}
