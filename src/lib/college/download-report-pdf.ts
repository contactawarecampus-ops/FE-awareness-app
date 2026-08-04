/**
 * Build an institutional outcome PDF matching the AwareCampus sample report.
 * Text-based (not a DOM screenshot) so the file is searchable and accreditation-ready.
 */
import type { CollegeProgrammeReportResponse } from "@/lib/api/types";
import { buildReportRecommendations } from "@/lib/college/report-recommendations";
import { normalizeProgrammeReport } from "@/lib/college/normalize-programme-report";
import { generateCertificateQrDataUrl } from "@/components/certificate/qr";

/** Fully filled report shape used by the PDF drawer. */
type ReportData = ReturnType<typeof normalizeProgrammeReport>;

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_X = 42;
const MARGIN_Y = 40;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const INK = "#0e1c2c";
const BODY = "#3d4a57";
const SUBTLE = "#6b7785";
const VERDANT = "#1b6b57";
const DEEP = "#12483b";
const MINT = "#e8f2ee";
const BORDER = "#d5dde5";
const PRIVACY_SOFT = "#efedfb";
const PRIVACY_FG = "#5b4fb0";
const WHITE = "#ffffff";

type JsPdf = import("jspdf").jsPDF;

export async function downloadProgrammeReportPdf(
  raw: CollegeProgrammeReportResponse,
  filename: string,
): Promise<void> {
  const data = normalizeProgrammeReport(raw);
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4",
  });

  const appUrl = (
    process.env.NEXT_PUBLIC_APP_URL || "https://www.awarecampus.com"
  ).replace(/\/$/, "");
  const verifyUrl = `${appUrl}/college/reports/${encodeURIComponent(data.course.slug)}`;
  let qrDataUrl: string | null = null;
  try {
    qrDataUrl = await generateCertificateQrDataUrl(verifyUrl);
  } catch {
    qrDataUrl = null;
  }

  const invitedBase = Math.max(data.invited, data.summary.enrolled, 1);
  const completionOfInvited = pct(data.summary.completedCount, invitedBase);
  const recommendations = buildReportRecommendations({
    enrolled: data.summary.enrolled,
    invited: data.invited,
    completedCount: data.summary.completedCount,
    completedPct: completionOfInvited,
    passedCount: data.reportMetrics.certificatesIssued,
    avgScore: data.reportMetrics.avgScore,
    institutionAvgPct: completionOfInvited,
    byDepartment: data.byDepartment,
    largestDropOff: data.reportMetrics.largestDropOff,
    assessmentPassRate: data.reportMetrics.assessmentPassRate,
  });

  drawCoverAndSummary(pdf, data, completionOfInvited, invitedBase);
  pdf.addPage();
  drawJourneyAndDepartments(pdf, data, invitedBase);
  pdf.addPage();
  drawImpactAndRecommendations(pdf, data, recommendations, completionOfInvited);
  pdf.addPage();
  drawComplianceAndAuth(pdf, data, qrDataUrl, verifyUrl);

  pdf.save(filename);
}

function drawCoverAndSummary(
  pdf: JsPdf,
  data: ReportData,
  completionPct: number,
  invitedBase: number,
) {
  let y = MARGIN_Y;

  // Logo placeholder
  pdf.setDrawColor(BORDER);
  pdf.setFillColor(MINT);
  pdf.roundedRect(MARGIN_X, y, 72, 72, 4, 4, "FD");
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(VERDANT);
  pdf.text("COLLEGE", MARGIN_X + 36, y + 32, { align: "center" });
  pdf.text("LOGO", MARGIN_X + 36, y + 44, { align: "center" });

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(SUBTLE);
  pdf.text("OUTCOME REPORT", MARGIN_X + 90, y + 18);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.setTextColor(INK);
  const collegeLines = pdf.splitTextToSize(data.college.name, CONTENT_W - 100);
  pdf.text(collegeLines, MARGIN_X + 90, y + 40);
  y += Math.max(72, 28 + collegeLines.length * 20) + 18;

  // Meta grid
  const metaItems: Array<[string, string]> = [
    ["PREPARED BY", "AwareCampus\nInstitutional Student Awareness\nProgramme Platform"],
    ["ACADEMIC YEAR", data.meta.academicYear],
    ["PROGRAMME", data.meta.programme],
    ["COURSE", data.course.title],
    ["REPORT GENERATED", formatLongDate(data.meta.generatedAt)],
  ];

  const colW = CONTENT_W / 3;
  metaItems.forEach((item, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = MARGIN_X + col * colW;
    const yy = y + row * 58;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7.5);
    pdf.setTextColor(SUBTLE);
    pdf.text(item[0], x, yy);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    pdf.setTextColor(INK);
    const lines = pdf.splitTextToSize(item[1], colW - 12);
    pdf.text(lines, x, yy + 14);
  });
  y += 58 * 2 + 8;

  // Trust badges
  const badges = [
    "PRIVACY FIRST",
    "AGGREGATE DATA ONLY",
    "AUTO GENERATED",
    "ACCREDITATION READY",
  ];
  let bx = MARGIN_X;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  for (const badge of badges) {
    const tw = pdf.getTextWidth(badge) + 14;
    pdf.setFillColor(MINT);
    pdf.roundedRect(bx, y, tw, 16, 2, 2, "F");
    pdf.setTextColor(DEEP);
    pdf.text(badge, bx + 7, y + 11);
    bx += tw + 6;
  }
  y += 36;

  // Executive summary
  sectionLabel(pdf, "EXECUTIVE SUMMARY", y);
  y += 18;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(16);
  pdf.setTextColor(INK);
  const headline = `${completionPct}% of invited students successfully completed the ${data.course.title} Programme.`;
  const headlineLines = pdf.splitTextToSize(headline, CONTENT_W * 0.58);
  pdf.text(headlineLines, MARGIN_X, y + 14);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9.5);
  pdf.setTextColor(BODY);
  const blurb =
    "This report provides institution-level learning outcomes suitable for accreditation, compliance and annual reporting. All figures are drawn directly from platform records and are presented in aggregate only.";
  pdf.text(
    pdf.splitTextToSize(blurb, CONTENT_W * 0.58),
    MARGIN_X,
    y + 14 + headlineLines.length * 18 + 8,
  );

  // Completion rate callout
  const boxX = MARGIN_X + CONTENT_W * 0.62;
  const boxW = CONTENT_W * 0.38;
  pdf.setFillColor(DEEP);
  pdf.roundedRect(boxX, y, boxW, 110, 4, 4, "F");
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor("#a8cfc3");
  pdf.text("COMPLETION RATE", boxX + 14, y + 22);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(36);
  pdf.setTextColor(WHITE);
  pdf.text(`${completionPct}%`, boxX + 14, y + 58);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8.5);
  pdf.setTextColor("#d5ebe3");
  const callout = `${fmt(data.summary.completedCount)} of ${fmt(invitedBase)} invited students completed all modules and the final assessment.`;
  pdf.text(pdf.splitTextToSize(callout, boxW - 28), boxX + 14, y + 74);

  y += 130;

  // Section 01 overview
  sectionHeading(pdf, "Institution Overview", "SECTION 01", y);
  y += 28;

  const overview = [
    {
      label: "STUDENTS INVITED",
      value: fmt(data.invited),
      detail: `Across ${data.reportMetrics.departmentsParticipated} departments`,
    },
    {
      label: "STUDENTS STARTED",
      value: fmt(data.summary.startedCount),
      detail: `${data.summary.startedPct}% of those enrolled`,
    },
    {
      label: "STUDENTS COMPLETED",
      value: fmt(data.summary.completedCount),
      detail: `${completionPct}% of those invited`,
    },
    {
      label: "CERTIFICATES ISSUED",
      value: fmt(data.reportMetrics.certificatesIssued),
      detail: "Individually verifiable",
    },
    {
      label: "DEPARTMENTS PARTICIPATED",
      value: fmt(data.reportMetrics.departmentsParticipated),
      detail:
        data.reportMetrics.departmentsParticipated > 0
          ? "With enrolled students"
          : "None yet",
    },
    {
      label: "AVERAGE LEARNING HOURS",
      value:
        data.reportMetrics.avgLearningHours != null
          ? String(data.reportMetrics.avgLearningHours)
          : "—",
      detail: "Per completing student",
    },
  ];

  const cardW = (CONTENT_W - 16) / 3;
  const cardH = 68;
  overview.forEach((item, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = MARGIN_X + col * (cardW + 8);
    const yy = y + row * (cardH + 8);
    pdf.setDrawColor(BORDER);
    pdf.setFillColor(WHITE);
    pdf.roundedRect(x, yy, cardW, cardH, 3, 3, "FD");
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7);
    pdf.setTextColor(SUBTLE);
    pdf.text(item.label, x + 10, yy + 16);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(20);
    pdf.setTextColor(INK);
    pdf.text(item.value, x + 10, yy + 40);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.setTextColor(BODY);
    pdf.text(item.detail, x + 10, yy + 56);
  });

  drawFooter(pdf, data, 1);
}

function drawJourneyAndDepartments(
  pdf: JsPdf,
  data: ReportData,
  invitedBase: number,
) {
  let y = MARGIN_Y;
  sectionHeading(pdf, "Learning Journey", "SECTION 02", y);
  y += 22;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9.5);
  pdf.setTextColor(BODY);
  pdf.text(
    pdf.splitTextToSize(
      `Student progression through each stage of the programme, as a proportion of the ${fmt(invitedBase)} students invited.`,
      CONTENT_W,
    ),
    MARGIN_X,
    y,
  );
  y += 28;

  const journeyBase = Math.max(invitedBase, data.summary.enrolled, 1);
  for (const step of data.funnel) {
    const stepPct = pct(step.value, journeyBase);
    const barMax = CONTENT_W - 160;
    const barW = Math.max(4, (stepPct / 100) * barMax);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9.5);
    pdf.setTextColor(step.warn ? "#b45309" : INK);
    const label = truncate(pdf, step.label, 200);
    pdf.text(label, MARGIN_X, y + 10);

    pdf.setFillColor(MINT);
    pdf.roundedRect(MARGIN_X + 210, y, barMax, 12, 2, 2, "F");
    pdf.setFillColor(step.warn ? "#d97706" : VERDANT);
    pdf.roundedRect(MARGIN_X + 210, y, barW, 12, 2, 2, "F");

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.setTextColor(INK);
    pdf.text(`${fmt(step.value)} · ${stepPct}%`, PAGE_W - MARGIN_X, y + 10, {
      align: "right",
    });
    y += 22;
  }

  y += 8;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8.5);
  pdf.setTextColor(BODY);
  const drop = data.reportMetrics.largestDropOff;
  const passNote =
    data.reportMetrics.assessmentAttempted > 0
      ? ` Assessment pass rate among those attempting: ${data.reportMetrics.assessmentPassRate}%.`
      : "";
  const dropNote = drop
    ? `Largest single drop-off: ${drop.fromLabel} to ${drop.toLabel} (${fmt(drop.drop)} students).`
    : "No material drop-off between consecutive stages.";
  pdf.text(
    pdf.splitTextToSize(`${dropNote}${passNote}`, CONTENT_W),
    MARGIN_X,
    y,
  );
  y += 36;

  sectionHeading(pdf, "Department Performance", "SECTION 03", y);
  y += 24;

  // Table header
  const cols = [
    { label: "RANK", w: 36 },
    { label: "DEPARTMENT", w: 190 },
    { label: "COMPLETION", w: 78 },
    { label: "CERTIFIED", w: 78 },
    { label: "AVG SCORE", w: 70 },
  ];
  pdf.setFillColor(MINT);
  pdf.rect(MARGIN_X, y, CONTENT_W, 20, "F");
  let hx = MARGIN_X + 8;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7.5);
  pdf.setTextColor(SUBTLE);
  for (const col of cols) {
    pdf.text(col.label, hx, y + 13);
    hx += col.w;
  }
  y += 24;

  const depts = data.byDepartment;
  const avgCompletion = completionOf(depts);
  const avgCertified =
    depts.length > 0
      ? Math.round(
          depts.reduce((s, d) => s + (d.certifiedPct ?? 0), 0) / depts.length,
        )
      : 0;
  const scoreValues = depts
    .map((d) => d.avgScore)
    .filter((s): s is number => s != null);
  const avgScoreInst =
    scoreValues.length > 0
      ? Math.round(scoreValues.reduce((a, b) => a + b, 0) / scoreValues.length)
      : data.reportMetrics.avgScore;

  depts.forEach((dept, i) => {
    if (y > PAGE_H - 80) {
      drawFooter(pdf, data, 2);
      pdf.addPage();
      y = MARGIN_Y;
    }
    const rank = String(i + 1).padStart(2, "0");
    if (i % 2 === 1) {
      pdf.setFillColor("#f7faf8");
      pdf.rect(MARGIN_X, y - 4, CONTENT_W, 22, "F");
    }
    let x = MARGIN_X + 8;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.setTextColor(INK);
    pdf.text(rank, x, y + 10);
    x += cols[0].w;

    pdf.setFont("helvetica", i === 0 ? "bold" : "normal");
    pdf.text(truncate(pdf, dept.name, cols[1].w - 8), x, y + 10);
    if (i === 0 && depts.length > 0) {
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(6.5);
      pdf.setTextColor(VERDANT);
      pdf.text("TOP PERFORMING", x, y + 18);
    }
    x += cols[1].w;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.setTextColor(INK);
    pdf.text(`${dept.pct}%`, x, y + 10);
    x += cols[2].w;
    pdf.text(`${dept.certifiedPct ?? 0}%`, x, y + 10);
    x += cols[3].w;
    pdf.text(dept.avgScore != null ? String(dept.avgScore) : "—", x, y + 10);
    y += i === 0 ? 26 : 20;
  });

  // Institution average row
  y += 4;
  pdf.setDrawColor(BORDER);
  pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  y += 14;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(9);
  pdf.setTextColor(INK);
  let x = MARGIN_X + 8 + cols[0].w;
  pdf.text("Institution average", x, y);
  x += cols[1].w;
  pdf.text(`${avgCompletion}%`, x, y);
  x += cols[2].w;
  pdf.text(`${avgCertified}%`, x, y);
  x += cols[3].w;
  pdf.text(avgScoreInst != null ? String(avgScoreInst) : "—", x, y);

  drawFooter(pdf, data, 2);
}

function drawImpactAndRecommendations(
  pdf: JsPdf,
  data: ReportData,
  recommendations: string[],
  completionPct: number,
) {
  let y = MARGIN_Y;
  sectionHeading(pdf, "Institution Impact", "SECTION 04", y);
  y += 28;

  const impact = [
    {
      value: fmt(data.reportMetrics.certificatesIssued),
      label: "CERTIFICATES ISSUED",
    },
    {
      value: fmt(data.summary.startedCount),
      label: "STUDENTS REACHED",
    },
    {
      value: fmt(data.reportMetrics.departmentsParticipated),
      label: "DEPARTMENTS COVERED",
    },
    { value: `${completionPct}%`, label: "COMPLETION RATE" },
    {
      value:
        data.reportMetrics.avgLearningHours != null
          ? String(data.reportMetrics.avgLearningHours)
          : "—",
      label: "AVG LEARNING HOURS",
    },
  ];

  const iw = (CONTENT_W - 24) / 3;
  impact.forEach((item, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = MARGIN_X + col * (iw + 12);
    const yy = y + row * 72;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(26);
    pdf.setTextColor(DEEP);
    pdf.text(item.value, x, yy + 24);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7.5);
    pdf.setTextColor(SUBTLE);
    pdf.text(item.label, x, yy + 42);
  });
  y += 160;

  // Privacy callout
  pdf.setFillColor(PRIVACY_SOFT);
  pdf.roundedRect(MARGIN_X, y, CONTENT_W, 52, 4, 4, "F");
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  pdf.setTextColor(PRIVACY_FG);
  pdf.text("Privacy Protected", MARGIN_X + 14, y + 20);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(BODY);
  pdf.text(
    "No individual record is retrievable by the institution.",
    MARGIN_X + 14,
    y + 36,
  );
  y += 72;

  sectionHeading(pdf, "Recommendations", "SECTION 05", y);
  y += 24;

  recommendations.forEach((rec, i) => {
    const num = String(i + 1).padStart(2, "0");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.setTextColor(VERDANT);
    pdf.text(num, MARGIN_X, y + 10);

    const parts = splitTitleBody(rec);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10.5);
    pdf.setTextColor(INK);
    const titleLines = pdf.splitTextToSize(parts.title, CONTENT_W - 36);
    pdf.text(titleLines, MARGIN_X + 28, y + 10);
    let yy = y + 10 + titleLines.length * 13;
    if (parts.body) {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(9);
      pdf.setTextColor(BODY);
      const bodyLines = pdf.splitTextToSize(parts.body, CONTENT_W - 36);
      pdf.text(bodyLines, MARGIN_X + 28, yy + 4);
      yy += bodyLines.length * 12 + 4;
    }
    y = yy + 16;
  });

  drawFooter(pdf, data, 3);
}

function drawComplianceAndAuth(
  pdf: JsPdf,
  data: ReportData,
  qrDataUrl: string | null,
  verifyUrl: string,
) {
  let y = MARGIN_Y;
  sectionHeading(pdf, "Compliance & Submission Suitability", "SECTION 06", y);
  y += 22;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9.5);
  pdf.setTextColor(BODY);
  pdf.text(
    pdf.splitTextToSize(
      "This report is structured for direct inclusion in the following institutional submissions without further formatting or redaction.",
      CONTENT_W,
    ),
    MARGIN_X,
    y,
  );
  y += 28;

  const tags = [
    "NAAC Documentation",
    "CSR Reporting",
    "Institution Annual Report",
    "Government Submission",
    "IQAC Records",
    "Academic Council Review",
    "Evidence-Based Reporting",
  ];
  let tx = MARGIN_X;
  let ty = y;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  for (const tag of tags) {
    const tw = pdf.getTextWidth(tag) + 16;
    if (tx + tw > PAGE_W - MARGIN_X) {
      tx = MARGIN_X;
      ty += 24;
    }
    pdf.setFillColor(MINT);
    pdf.roundedRect(tx, ty, tw, 18, 2, 2, "F");
    pdf.setTextColor(DEEP);
    pdf.text(tag, tx + 8, ty + 12);
    tx += tw + 8;
  }
  y = ty + 36;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(SUBTLE);
  pdf.text("DATA RESIDENCY", MARGIN_X, y);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9.5);
  pdf.setTextColor(INK);
  pdf.text("Stored and processed in India", MARGIN_X, y + 14);
  y += 36;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(SUBTLE);
  pdf.text("PRIVACY STATEMENT", MARGIN_X, y);
  y += 14;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(BODY);
  const privacy = [
    "This report contains aggregate institutional metrics only. No individual student identities, assessment responses or personal information are included.",
    "The platform does not record HIV status, test results, sexual history or medical records. Questions submitted by students within the programme are stored without any link to the student who asked them, and cannot be attributed to an individual by the institution or by AwareCampus.",
  ];
  for (const p of privacy) {
    const lines = pdf.splitTextToSize(p, CONTENT_W);
    pdf.text(lines, MARGIN_X, y);
    y += lines.length * 12 + 8;
  }
  y += 12;

  sectionHeading(pdf, "Authorisation & Verification", "SECTION 07", y);
  y += 28;

  // Signature blocks
  const sigW = (CONTENT_W - 24) / 2;
  drawSignatureBlock(pdf, MARGIN_X, y, sigW, "Principal", data.college.name);
  drawSignatureBlock(
    pdf,
    MARGIN_X + sigW + 24,
    y,
    sigW,
    "IQAC Coordinator",
    "Internal Quality Assurance Cell",
  );
  y += 90;

  // Verify panel
  pdf.setDrawColor(BORDER);
  pdf.setFillColor("#f8faf9");
  pdf.roundedRect(MARGIN_X, y, CONTENT_W, 120, 4, 4, "FD");

  if (qrDataUrl) {
    pdf.addImage(qrDataUrl, "PNG", MARGIN_X + 16, y + 16, 72, 72);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(7.5);
    pdf.setTextColor(SUBTLE);
    pdf.text("SCAN TO VERIFY", MARGIN_X + 52, y + 100, { align: "center" });
    pdf.text("THIS REPORT", MARGIN_X + 52, y + 110, { align: "center" });
  }

  const vx = MARGIN_X + 110;
  const verifyMeta: Array<[string, string]> = [
    ["REPORT ID", data.meta.reportId],
    ["GENERATED", formatDateTimeIst(data.meta.generatedAt)],
    ["VERSION", "1.0 · Final"],
    ["VERIFY AT", shortenUrl(verifyUrl)],
  ];
  verifyMeta.forEach((row, i) => {
    const yy = y + 22 + i * 22;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7.5);
    pdf.setTextColor(SUBTLE);
    pdf.text(row[0], vx, yy);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    pdf.setTextColor(INK);
    pdf.text(row[1], vx + 90, yy);
  });

  y += 140;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7.5);
  pdf.setTextColor(SUBTLE);
  pdf.text(
    "GENERATED BY AWARECAMPUS — STUDENT AWARENESS PROGRAMME PLATFORM",
    MARGIN_X,
    y,
  );
  y += 14;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7.5);
  pdf.setTextColor(BODY);
  const disclaimer = [
    "This report is generated from programme participation and learning analytics. It is intended to support institutional reporting and should be reviewed alongside the institution's own policies and documentation.",
    "AwareCampus is an independent education technology platform that helps educational institutions deliver structured student awareness programmes. It is not affiliated with or endorsed by any government authority, university, or regulatory body unless explicitly stated.",
  ];
  for (const line of disclaimer) {
    const lines = pdf.splitTextToSize(line, CONTENT_W);
    pdf.text(lines, MARGIN_X, y);
    y += lines.length * 10 + 6;
  }

  drawFooter(pdf, data, 4);
}

function drawSignatureBlock(
  pdf: JsPdf,
  x: number,
  y: number,
  w: number,
  title: string,
  subtitle: string,
) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  pdf.setTextColor(INK);
  pdf.text(title, x, y);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8.5);
  pdf.setTextColor(BODY);
  pdf.text(subtitle, x, y + 14);
  pdf.setDrawColor(BORDER);
  pdf.line(x, y + 48, x + w - 10, y + 48);
  pdf.setFontSize(8);
  pdf.setTextColor(SUBTLE);
  pdf.text("Date: ___________________", x, y + 64);
}

function sectionLabel(pdf: JsPdf, label: string, y: number) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(VERDANT);
  pdf.text(label, MARGIN_X, y);
}

function sectionHeading(
  pdf: JsPdf,
  title: string,
  section: string,
  y: number,
) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(14);
  pdf.setTextColor(INK);
  pdf.text(title, MARGIN_X, y + 12);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(SUBTLE);
  pdf.text(section, PAGE_W - MARGIN_X, y + 12, { align: "right" });
  pdf.setDrawColor(BORDER);
  pdf.line(MARGIN_X, y + 18, PAGE_W - MARGIN_X, y + 18);
}

function drawFooter(pdf: JsPdf, data: ReportData, page: number) {
  const y = PAGE_H - 24;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);
  pdf.setTextColor(SUBTLE);
  const left = `${data.college.name.toUpperCase()} · ACADEMIC YEAR ${data.meta.academicYear}`;
  const right = `REPORT ${data.meta.reportId} · GENERATED ${formatLongDate(data.meta.generatedAt).toUpperCase()}`;
  pdf.text(truncate(pdf, left, CONTENT_W * 0.48), MARGIN_X, y);
  pdf.text(truncate(pdf, right, CONTENT_W * 0.48), PAGE_W - MARGIN_X, y, {
    align: "right",
  });
  // page hint unused visually but kept for future — silence unused
  void page;
}

function pct(part: number, whole: number): number {
  if (whole <= 0) return 0;
  if (part <= 0) return 0;
  if (part >= whole) return 100;
  return Math.round((part / whole) * 100);
}

function fmt(n: number): string {
  return n.toLocaleString("en-IN");
}

function completionOf(depts: ReportData["byDepartment"]): number {
  if (depts.length === 0) return 0;
  return Math.round(depts.reduce((s, d) => s + d.pct, 0) / depts.length);
}

function truncate(pdf: JsPdf, text: string, maxW: number): string {
  if (pdf.getTextWidth(text) <= maxW) return text;
  let t = text;
  while (t.length > 1 && pdf.getTextWidth(`${t}…`) > maxW) {
    t = t.slice(0, -1);
  }
  return `${t}…`;
}

function splitTitleBody(rec: string): { title: string; body: string } {
  const idx = rec.indexOf(". ");
  if (idx > 0 && idx < 120) {
    return {
      title: rec.slice(0, idx + 1),
      body: rec.slice(idx + 2),
    };
  }
  return { title: rec, body: "" };
}

function formatLongDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function formatDateTimeIst(iso: string): string {
  const d = new Date(iso);
  const date = d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  const time = d.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  });
  return `${date}, ${time} IST`;
}

function shortenUrl(url: string): string {
  return url.replace(/^https?:\/\//, "");
}
