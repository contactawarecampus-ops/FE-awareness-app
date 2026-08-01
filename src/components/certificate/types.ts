export type CertificateData = {
  studentName: string;
  college: string;
  courseTitle: string;
  code: string;
  completedOn: string;
  scorePercent: number;
  passThresholdPercent: number;
  /** Full URL encoded in the QR (e.g. https://app…/verify/AC-…) */
  verifyUrl: string;
  /** Short label under the QR (e.g. awarecampus.app/verify) */
  verifyLabel: string;
};

export const CERTIFICATE_DISCLAIMER =
  "This certificate records completion of an educational programme. It is not a medical qualification and does not certify any health status. Verification confirms authenticity only — it never reveals answers, questions or health information.";

export const CERTIFICATE_TAGLINE = "Breaking the taboo. Building awareness.";
