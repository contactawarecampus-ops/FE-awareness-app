import { CERT_CODE_PATTERN, SLUG_PATTERN } from "@/lib/security/constants";

const ALLOWED_BFF_PREFIXES = ["student/", "public/certificates/"] as const;

export function isSafePathSegment(segment: string): boolean {
  if (!segment || segment.length > 128) return false;
  if (segment.includes("..") || segment.includes("\\")) return false;
  if (CERT_CODE_PATTERN.test(segment)) return true;
  if (SLUG_PATTERN.test(segment)) return true;
  return /^[a-z][a-z0-9-]*$/i.test(segment);
}

export function isAllowedBffPath(parts: string[]): boolean {
  if (!parts.length || parts.length > 8) return false;
  // Reject empty segments from accidental `//` collapse
  if (parts.some((part) => part.length === 0)) return false;
  if (!parts.every(isSafePathSegment)) return false;
  const joined = parts.join("/");
  return ALLOWED_BFF_PREFIXES.some((prefix) => joined.startsWith(prefix));
}
