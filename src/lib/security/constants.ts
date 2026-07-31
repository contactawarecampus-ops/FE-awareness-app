/** Shared constants that must stay aligned with the Nest API. */

export const SESSION_COOKIE = "ac_session";
export const COLLEGE_SESSION_COOKIE = "ac_college_session";

/** JWT lifetime from BE — keep cookie TTL in sync */
export const SESSION_MAX_AGE_SECONDS = 60 * 60; // 1h

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;
export const CERT_CODE_PATTERN = /^AC-\d{4}-\d{6,8}$/i;

export const ASK_CATEGORIES = [
  "HIV & testing",
  "STIs",
  "Consent",
  "Relationships",
  "Campus support",
  "Something else",
] as const;

export type AskCategory = (typeof ASK_CATEGORIES)[number];
