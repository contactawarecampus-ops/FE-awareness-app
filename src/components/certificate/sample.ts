import type { CertificateData } from "./types";

/** Demo payload matching the design mock (AwareCampus branding). */
export const SAMPLE_CERTIFICATE: CertificateData = {
  studentName: "Ananya Rao",
  college: "Demo College of Karnataka",
  courseTitle: "Student Sexual Health and HIV Awareness Programme",
  code: "AC-2026-000001",
  completedOn: "29 July 2026",
  scorePercent: 85,
  passThresholdPercent: 70,
  verifyUrl: "http://localhost:3000/verify/AC-2026-000001",
  verifyLabel: "awarecampus.app/verify",
};
