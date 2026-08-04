export type CertificateData = {
  studentName: string;
  college: string;
  courseTitle: string;
  code: string;
  completedOn: string;
  /** Full URL encoded in the QR (e.g. https://app…/verify/AC-…) */
  verifyUrl: string;
  /** Short label under the QR (e.g. awarecampus.app/verify) */
  verifyLabel: string;
};

/** Fixed print surface — PDF and on-screen preview share this size. */
export const CERTIFICATE_DESIGN_WIDTH = 1100;
export const CERTIFICATE_DESIGN_HEIGHT = 700;

export const CERTIFICATE_DISCLAIMER =
  "This certificate records completion of an educational programme. It is not a medical qualification and does not certify any health status. Verification confirms authenticity only — it never reveals answers, questions or health information.";

export const CERTIFICATE_TAGLINE = "Breaking the taboo. Building awareness.";
