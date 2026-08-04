/**
 * Institutional outcome PDF — layout & palette match Outcome Report.dc.html
 * (navy #0D2B4D + red #E6322F). Text-based for searchable institutional exports.
 */
import type { CollegeProgrammeReportResponse } from "@/lib/api/types";
import { buildReportRecommendations } from "@/lib/college/report-recommendations";
import { normalizeProgrammeReport } from "@/lib/college/normalize-programme-report";
import { generateCertificateQrDataUrl } from "@/components/certificate/qr";

/** Fully filled report shape used by the PDF drawer. */
type ReportData = ReturnType<typeof normalizeProgrammeReport>;

const PAGE_W = 595.28;
const PAGE_H = 841.89;
/** ~0.55in margins from the design doc */
const MARGIN_X = 40;
const MARGIN_Y = 40;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

/** Outcome Report.dc.html palette */
const NAVY = "#0D2B4D";
const RED = "#E6322F";
const INK = "#0D2B4D";
const BODY = "#33475C";
const SUBTLE = "#7086A0";
const MUTED = "#5B7189";
const BORDER = "#D3DCE5";
const TRACK = "#EDF1F5";
const SOFT = "#F3F6F9";
const BAR_SOFT = "#E1E7ED";
const WHITE = "#ffffff";
const NAVY_MUTED = "#8FA6BE";
const NAVY_SOFT = "#B5C4D4";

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
  const verifyUrl = `${appUrl}/v/${encodeURIComponent(data.meta.reportId)}/${encodeURIComponent(data.course.slug)}`;
  let qrDataUrl: string | null = null;
  try {
    qrDataUrl = await generateCertificateQrDataUrl(verifyUrl, {
      dark: "#0D2B4D",
    });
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

  // Institution header — logo + college | Prepared by
  const logoSize = 48;
  pdf.setDrawColor(BORDER);
  pdf.setLineDashPattern([2, 2], 0);
  pdf.roundedRect(MARGIN_X, y, logoSize, logoSize, 2, 2, "S");
  pdf.setLineDashPattern([], 0);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(6);
  pdf.setTextColor("#9AABBD");
  pdf.text("COLLEGE", MARGIN_X + logoSize / 2, y + 20, { align: "center" });
  pdf.text("LOGO", MARGIN_X + logoSize / 2, y + 30, { align: "center" });

  const textX = MARGIN_X + logoSize + 14;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(RED);
  pdf.text("OUTCOME REPORT", textX, y + 10);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(16);
  pdf.setTextColor(INK);
  const collegeLines = pdf.splitTextToSize(
    data.college.name,
    CONTENT_W - logoSize - 150,
  );
  pdf.text(collegeLines, textX, y + 28);

  // Prepared by (right)
  const prepX = PAGE_W - MARGIN_X;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(SUBTLE);
  pdf.text("PREPARED BY", prepX, y + 10, { align: "right" });
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.setTextColor(INK);
  pdf.text("AwareCampus", prepX, y + 26, { align: "right" });
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(SUBTLE);
  pdf.text("Institutional Student Awareness", prepX, y + 40, {
    align: "right",
  });
  pdf.text("Programme Platform", prepX, y + 50, { align: "right" });

  y += Math.max(logoSize, 52) + 14;
  pdf.setDrawColor(NAVY);
  pdf.setLineWidth(2.5);
  pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  pdf.setLineWidth(0.5);
  y += 14;

  // Meta strip — only fields we have
  const metaItems: Array<[string, string]> = [
    ["ACADEMIC YEAR", data.meta.academicYear],
  ];
  if (data.meta.programme) {
    metaItems.push(["PROGRAMME", data.meta.programme]);
  }
  metaItems.push(
    ["COURSE", data.course.title],
    ["REPORT GENERATED", formatLongDate(data.meta.generatedAt)],
  );

  const metaCols = metaItems.length;
  const metaColW = CONTENT_W / metaCols;
  pdf.setDrawColor(BORDER);
  pdf.line(MARGIN_X, y + 44, PAGE_W - MARGIN_X, y + 44);
  metaItems.forEach((item, i) => {
    const x = MARGIN_X + i * metaColW;
    if (i > 0) {
      pdf.setDrawColor(BORDER);
      pdf.line(x, y, x, y + 44);
    }
    const pad = i === 0 ? 0 : 12;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(6.5);
    pdf.setTextColor(SUBTLE);
    pdf.text(item[0], x + pad, y + 12);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.setTextColor(INK);
    const lines = pdf.splitTextToSize(item[1], metaColW - pad - 8);
    pdf.text(lines, x + pad, y + 28);
  });
  y += 56;

  // Trust badges
  const badges: Array<{ label: string; solid?: boolean }> = [
    { label: "PRIVACY FIRST" },
    { label: "AGGREGATE DATA ONLY" },
    { label: "AUTO GENERATED" },
    { label: "ACCREDITATION SUPPORT", solid: true },
  ];
  let bx = MARGIN_X;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  for (const badge of badges) {
    const tw = pdf.getTextWidth(badge.label) + 16;
    if (badge.solid) {
      pdf.setFillColor(NAVY);
      pdf.setDrawColor(NAVY);
      pdf.roundedRect(bx, y, tw, 18, 1, 1, "FD");
      pdf.setTextColor(WHITE);
    } else {
      pdf.setFillColor(SOFT);
      pdf.setDrawColor(BORDER);
      pdf.roundedRect(bx, y, tw, 18, 1, 1, "FD");
      pdf.setTextColor(INK);
    }
    pdf.text(badge.label, bx + 8, y + 12);
    bx += tw + 6;
  }
  y += 36;

  // Executive summary
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(RED);
  pdf.text("EXECUTIVE SUMMARY", MARGIN_X, y);
  y += 16;

  const leftW = CONTENT_W * 0.62;
  const boxW = CONTENT_W * 0.36;
  const boxX = MARGIN_X + CONTENT_W - boxW;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.setTextColor(INK);
  const headline = `${completionPct}% of invited students successfully completed the ${data.course.title}.`;
  const headlineLines = pdf.splitTextToSize(headline, leftW - 16);
  pdf.text(headlineLines, MARGIN_X, y + 14);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(BODY);
  const blurb =
    "This report provides institution-level learning outcomes that can support accreditation documentation, compliance files, and annual reporting. All figures are drawn from platform records and are presented in aggregate only.";
  pdf.text(
    pdf.splitTextToSize(blurb, leftW - 16),
    MARGIN_X,
    y + 14 + headlineLines.length * 20 + 10,
  );

  // Completion rate callout — navy box, red %
  const boxH = 118;
  pdf.setFillColor(NAVY);
  pdf.rect(boxX, y, boxW, boxH, "F");
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(NAVY_MUTED);
  pdf.text("COMPLETION RATE", boxX + 16, y + 20);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(42);
  pdf.setTextColor(WHITE);
  pdf.text(String(completionPct), boxX + 16, y + 62);
  const pctW = pdf.getTextWidth(String(completionPct));
  pdf.setFontSize(18);
  pdf.setTextColor(RED);
  pdf.text("%", boxX + 16 + pctW + 2, y + 58);
  pdf.setDrawColor("#2a4566");
  pdf.line(boxX + 16, y + 74, boxX + boxW - 16, y + 74);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8.5);
  pdf.setTextColor(NAVY_SOFT);
  const callout = `${fmt(data.summary.completedCount)} of ${fmt(invitedBase)} invited students completed all modules and the final assessment.`;
  pdf.text(pdf.splitTextToSize(callout, boxW - 32), boxX + 16, y + 88);

  y += boxH + 28;

  // Section 01 — Institution Overview
  sectionHeading(pdf, "Institution Overview", "SECTION 01", y);
  y += 26;

  const overview: Array<{ label: string; value: string; detail: string }> = [
    {
      label: "STUDENTS INVITED",
      value: fmt(data.invited),
      detail:
        data.reportMetrics.departmentsParticipated > 0
          ? `Across ${data.reportMetrics.departmentsParticipated} departments`
          : "Invitation records",
    },
    {
      label: "STUDENTS STARTED",
      value: fmt(data.summary.startedCount),
      detail: `${pct(data.summary.startedCount, invitedBase)}% of those invited`,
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
  ];
  if (data.reportMetrics.avgLearningHours != null) {
    overview.push({
      label: "EST. LEARNING HOURS",
      value: String(data.reportMetrics.avgLearningHours),
      detail: "Designed programme length",
    });
  }

  drawMetricGrid(pdf, overview, MARGIN_X, y, 3, 70);

  drawFooter(pdf, data);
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
  pdf.setFontSize(10);
  pdf.setTextColor(BODY);
  pdf.text(
    pdf.splitTextToSize(
      `Student progression through each stage of the programme, as a proportion of the ${fmt(invitedBase)} students invited.`,
      CONTENT_W,
    ),
    MARGIN_X,
    y,
  );
  y += 26;

  const journeyBase = Math.max(invitedBase, data.summary.enrolled, 1);
  const labelW = 150;
  const valueW = 90;
  const barMax = CONTENT_W - labelW - valueW - 16;

  data.funnel.forEach((step, i) => {
    const stepPct = pct(step.value, journeyBase);
    const barW = Math.max(2, (stepPct / 100) * barMax);
    const isLast = i === data.funnel.length - 1;
    const rowH = 28;

    if (isLast) {
      pdf.setFillColor(SOFT);
      pdf.rect(MARGIN_X, y, CONTENT_W, rowH, "F");
    }
    pdf.setDrawColor(BORDER);
    pdf.rect(MARGIN_X, y, CONTENT_W, rowH, "S");

    pdf.setFont("helvetica", isLast ? "bold" : "bold");
    pdf.setFontSize(10);
    pdf.setTextColor(INK);
    pdf.text(truncate(pdf, step.label, labelW - 8), MARGIN_X + 12, y + 18);

    const barX = MARGIN_X + labelW;
    pdf.setFillColor(isLast ? BAR_SOFT : TRACK);
    pdf.rect(barX, y + 8, barMax, 12, "F");
    pdf.setFillColor(isLast ? RED : NAVY);
    pdf.rect(barX, y + 8, barW, 12, "F");

    pdf.setFont("helvetica", isLast ? "bold" : "bold");
    pdf.setFontSize(9.5);
    pdf.setTextColor(isLast ? RED : INK);
    pdf.text(
      `${fmt(step.value)} · ${stepPct}%`,
      PAGE_W - MARGIN_X - 10,
      y + 18,
      { align: "right" },
    );
    y += rowH;
  });

  y += 12;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8.5);
  pdf.setTextColor(SUBTLE);
  const drop = data.reportMetrics.largestDropOff;
  const notes: string[] = [];
  if (drop && drop.drop > 0) {
    notes.push(
      `Largest single drop-off: ${drop.fromLabel} to ${drop.toLabel} (${fmt(drop.drop)} students).`,
    );
  }
  if (data.reportMetrics.assessmentAttempted > 0) {
    notes.push(
      `Assessment pass rate among those attempting: ${data.reportMetrics.assessmentPassRate}%.`,
    );
  }
  if (notes.length > 0) {
    pdf.text(pdf.splitTextToSize(notes.join("  "), CONTENT_W), MARGIN_X, y);
    y += 28;
  } else {
    y += 12;
  }

  sectionHeading(pdf, "Department Performance", "SECTION 03", y);
  y += 24;

  const hasScores = data.byDepartment.some((d) => d.avgScore != null);
  const cols = hasScores
    ? [
        { label: "RANK", w: 36 },
        { label: "DEPARTMENT", w: 170 },
        { label: "COMPLETION", w: 160 },
        { label: "CERTIFIED", w: 70 },
        { label: "AVG SCORE", w: 70 },
      ]
    : [
        { label: "RANK", w: 36 },
        { label: "DEPARTMENT", w: 200 },
        { label: "COMPLETION", w: 180 },
        { label: "CERTIFIED", w: 90 },
      ];

  // Navy table header
  pdf.setFillColor(NAVY);
  pdf.rect(MARGIN_X, y, CONTENT_W, 22, "F");
  let hx = MARGIN_X + 10;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(WHITE);
  for (const col of cols) {
    if (col.label === "CERTIFIED" || col.label === "AVG SCORE") {
      pdf.text(col.label, hx + col.w - 8, y + 14, { align: "right" });
    } else {
      pdf.text(col.label, hx, y + 14);
    }
    hx += col.w;
  }
  y += 22;

  const depts = [...data.byDepartment].sort((a, b) => b.pct - a.pct);
  const avgCompletion = completionOf(depts);
  const avgCertified =
    depts.length > 0
      ? Math.round(
          depts.reduce((s, d) => s + (d.certifiedPct ?? d.pct), 0) /
            depts.length,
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
    if (y > PAGE_H - 90) {
      drawFooter(pdf, data);
      pdf.addPage();
      y = MARGIN_Y;
    }
    const rank = String(i + 1).padStart(2, "0");
    const rowH = i === 0 ? 28 : 24;
    const isTop = i === 0 && depts.length > 0;

    if (isTop) {
      pdf.setFillColor(SOFT);
      pdf.rect(MARGIN_X, y, CONTENT_W, rowH, "F");
    }
    pdf.setDrawColor(BORDER);
    pdf.line(MARGIN_X, y + rowH, PAGE_W - MARGIN_X, y + rowH);

    let x = MARGIN_X + 10;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    pdf.setTextColor(isTop ? RED : SUBTLE);
    pdf.text(rank, x, y + (isTop ? 16 : 15));
    x += cols[0].w;

    pdf.setFont("helvetica", isTop ? "bold" : "normal");
    pdf.setFontSize(10);
    pdf.setTextColor(INK);
    const nameMax = cols[1].w - (isTop ? 70 : 8);
    pdf.text(truncate(pdf, dept.name, nameMax), x, y + (isTop ? 16 : 15));
    if (isTop) {
      const badge = "TOP PERFORMING";
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(6);
      const bw = pdf.getTextWidth(badge) + 10;
      const bx = x + pdf.getTextWidth(truncate(pdf, dept.name, nameMax)) + 8;
      pdf.setFillColor(RED);
      pdf.roundedRect(bx, y + 8, bw, 12, 1, 1, "F");
      pdf.setTextColor(WHITE);
      pdf.text(badge, bx + 5, y + 16);
    }
    x += cols[1].w;

    // Completion bar + %
    const barTrackW = cols[2].w - 40;
    pdf.setFillColor(isTop ? BAR_SOFT : TRACK);
    pdf.rect(x, y + 8, barTrackW, 10, "F");
    pdf.setFillColor(isTop ? RED : NAVY);
    pdf.rect(x, y + 8, Math.max(2, (dept.pct / 100) * barTrackW), 10, "F");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.setTextColor(INK);
    pdf.text(`${dept.pct}%`, x + barTrackW + 6, y + 16);
    x += cols[2].w;

    pdf.setFont("helvetica", isTop ? "bold" : "normal");
    pdf.setFontSize(9.5);
    pdf.setTextColor(isTop ? INK : BODY);
    pdf.text(`${dept.certifiedPct ?? dept.pct}%`, x + cols[3].w - 8, y + 16, {
      align: "right",
    });
    x += cols[3].w;

    if (hasScores && cols[4]) {
      pdf.text(
        dept.avgScore != null ? String(dept.avgScore) : "—",
        x + cols[4].w - 8,
        y + 16,
        { align: "right" },
      );
    }
    y += rowH;
  });

  // Institution average
  pdf.setFillColor(SOFT);
  pdf.rect(MARGIN_X, y, CONTENT_W, 26, "F");
  pdf.setDrawColor(BORDER);
  pdf.line(MARGIN_X, y + 26, PAGE_W - MARGIN_X, y + 26);
  let ax = MARGIN_X + 10 + cols[0].w;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  pdf.setTextColor(INK);
  pdf.text("Institution average", ax, y + 16);
  ax += cols[1].w;
  const barTrackW = cols[2].w - 40;
  pdf.setFillColor(BAR_SOFT);
  pdf.rect(ax, y + 8, barTrackW, 10, "F");
  pdf.setFillColor(NAVY);
  pdf.rect(ax, y + 8, Math.max(2, (avgCompletion / 100) * barTrackW), 10, "F");
  pdf.text(`${avgCompletion}%`, ax + barTrackW + 6, y + 16);
  ax += cols[2].w;
  pdf.text(`${avgCertified}%`, ax + cols[3].w - 8, y + 16, { align: "right" });
  ax += cols[3].w;
  if (hasScores && cols[4]) {
    pdf.text(
      avgScoreInst != null ? String(avgScoreInst) : "—",
      ax + cols[4].w - 8,
      y + 16,
      { align: "right" },
    );
  }

  drawFooter(pdf, data);
}

function drawImpactAndRecommendations(
  pdf: JsPdf,
  data: ReportData,
  recommendations: string[],
  completionPct: number,
) {
  let y = MARGIN_Y;
  sectionHeading(pdf, "Institution Impact", "SECTION 04", y);
  y += 26;

  const impact: Array<{ value: string; label: string; privacy?: boolean }> = [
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
  ];
  if (data.reportMetrics.avgLearningHours != null) {
    impact.push({
      value: String(data.reportMetrics.avgLearningHours),
      label: "EST. LEARNING HOURS",
    });
  }
  impact.push({
    value: "Privacy\nProtected",
    label: "This report shows aggregate metrics only — no named student rows.",
    privacy: true,
  });

  const cols = 3;
  const gap = 1;
  const cellW = (CONTENT_W - gap * (cols - 1)) / cols;
  const cellH = 88;
  pdf.setFillColor(BORDER);
  const rows = Math.ceil(impact.length / cols);
  pdf.rect(MARGIN_X, y, CONTENT_W, rows * cellH + gap * (rows - 1), "F");

  impact.forEach((item, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = MARGIN_X + col * (cellW + gap);
    const yy = y + row * (cellH + gap);
    if (item.privacy) {
      pdf.setFillColor(NAVY);
      pdf.rect(x, yy, cellW, cellH, "F");
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(16);
      pdf.setTextColor(WHITE);
      const lines = pdf.splitTextToSize(item.value, cellW - 28);
      pdf.text(lines, x + 14, yy + 28);
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8.5);
      pdf.setTextColor(NAVY_SOFT);
      pdf.text(
        pdf.splitTextToSize(item.label, cellW - 28),
        x + 14,
        yy + 28 + lines.length * 18 + 8,
      );
    } else {
      pdf.setFillColor(WHITE);
      pdf.rect(x, yy, cellW, cellH, "F");
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(26);
      pdf.setTextColor(INK);
      pdf.text(item.value, x + 14, yy + 40);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(8);
      pdf.setTextColor(MUTED);
      pdf.text(item.label, x + 14, yy + 62);
    }
  });
  y += rows * cellH + gap * (rows - 1) + 28;

  sectionHeading(pdf, "Recommendations", "SECTION 05", y);
  y += 22;

  recommendations.forEach((rec, i) => {
    if (y > PAGE_H - 100) {
      drawFooter(pdf, data);
      pdf.addPage();
      y = MARGIN_Y;
    }
    const num = String(i + 1).padStart(2, "0");
    pdf.setDrawColor(BORDER);
    pdf.line(MARGIN_X, y + 40, PAGE_W - MARGIN_X, y + 40);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(13);
    pdf.setTextColor(RED);
    pdf.text(num, MARGIN_X, y + 16);

    const parts = splitTitleBody(rec);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.setTextColor(INK);
    const titleLines = pdf.splitTextToSize(parts.title, CONTENT_W - 40);
    pdf.text(titleLines, MARGIN_X + 32, y + 16);
    let yy = y + 16 + titleLines.length * 13;
    if (parts.body) {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(9.5);
      pdf.setTextColor(BODY);
      const bodyLines = pdf.splitTextToSize(parts.body, CONTENT_W - 40);
      pdf.text(bodyLines, MARGIN_X + 32, yy + 4);
      yy += bodyLines.length * 12 + 4;
    }
    y = Math.max(yy + 14, y + 48);
  });

  drawFooter(pdf, data);
}

function drawComplianceAndAuth(
  pdf: JsPdf,
  data: ReportData,
  qrDataUrl: string | null,
  verifyUrl: string,
) {
  let y = MARGIN_Y;
  sectionHeading(pdf, "Compliance & Submission Suitability", "SECTION 06", y);
  y += 20;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(BODY);
  pdf.text(
    pdf.splitTextToSize(
      "This report is structured to support institutional submissions such as IQAC records, annual reports, and related quality documentation. Institutions should review figures alongside their own policies before filing.",
      CONTENT_W,
    ),
    MARGIN_X,
    y,
  );
  y += 26;

  const tags = [
    "NAAC Documentation",
    "CSR Reporting",
    "Institution Annual Report",
    "Government Submission",
    "IQAC Records",
    "Academic Council Review",
    "Evidence-Based Reporting",
  ];
  const tagCols = 4;
  const tagGap = 1;
  const tagW = (CONTENT_W - tagGap * (tagCols - 1)) / tagCols;
  const tagH = 48;
  const allCells = [
    ...tags.map((t) => ({ type: "tag" as const, label: t })),
    {
      type: "residency" as const,
      label: "DATA RESIDENCY",
      value: "Primary database hosted in India",
    },
  ];
  pdf.setFillColor(BORDER);
  const tagRows = Math.ceil(allCells.length / tagCols);
  pdf.rect(
    MARGIN_X,
    y,
    CONTENT_W,
    tagRows * tagH + tagGap * (tagRows - 1),
    "F",
  );
  allCells.forEach((cell, i) => {
    const col = i % tagCols;
    const row = Math.floor(i / tagCols);
    const x = MARGIN_X + col * (tagW + tagGap);
    const yy = y + row * (tagH + tagGap);
    if (cell.type === "residency") {
      pdf.setFillColor(SOFT);
      pdf.rect(x, yy, tagW, tagH, "F");
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(6.5);
      pdf.setTextColor(SUBTLE);
      pdf.text(cell.label, x + 12, yy + 16);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(9.5);
      pdf.setTextColor(INK);
      pdf.text(
        pdf.splitTextToSize(cell.value, tagW - 24),
        x + 12,
        yy + 30,
      );
    } else {
      pdf.setFillColor(WHITE);
      pdf.rect(x, yy, tagW, tagH, "F");
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(9.5);
      pdf.setTextColor(INK);
      pdf.text(pdf.splitTextToSize(cell.label, tagW - 24), x + 12, yy + 22);
    }
  });
  y += tagRows * tagH + tagGap * (tagRows - 1) + 24;

  // Privacy statement box
  pdf.setDrawColor(NAVY);
  pdf.setLineWidth(1);
  pdf.rect(MARGIN_X, y, CONTENT_W, 98, "S");
  pdf.setLineWidth(0.5);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(RED);
  pdf.text("PRIVACY STATEMENT", MARGIN_X + 16, y + 18);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(INK);
  const privacy1 =
    "This report contains aggregate institutional metrics only. No individual student identities, assessment responses or personal information are included.";
  pdf.text(pdf.splitTextToSize(privacy1, CONTENT_W - 32), MARGIN_X + 16, y + 34);
  pdf.setFontSize(8.5);
  pdf.setTextColor(MUTED);
  const privacy2 =
    "The platform does not record HIV status, test results, sexual history or medical records. Questions submitted through the anonymous ask channel are stored without a student account link and are not designed to be attributed to an individual by the institution or by AwareCampus.";
  const privacy2Lines = pdf.splitTextToSize(privacy2, CONTENT_W - 32);
  pdf.text(privacy2Lines, MARGIN_X + 16, y + 58);
  y += 118;

  sectionHeading(pdf, "Authorisation & Verification", "SECTION 07", y);
  y += 28;

  const sigW = (CONTENT_W - 160 - 40) / 2;
  drawSignatureBlock(pdf, MARGIN_X, y, sigW, "Principal", data.college.name);
  drawSignatureBlock(
    pdf,
    MARGIN_X + sigW + 24,
    y,
    sigW,
    "IQAC Coordinator",
    "Internal Quality Assurance Cell",
  );

  // QR on the right
  const qx = PAGE_W - MARGIN_X - 74;
  if (qrDataUrl) {
    pdf.setDrawColor(BORDER);
    pdf.rect(qx, y, 74, 74, "S");
    pdf.addImage(qrDataUrl, "PNG", qx + 5, y + 5, 64, 64);
  } else {
    pdf.setDrawColor(BORDER);
    pdf.rect(qx, y, 74, 74, "S");
  }
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(SUBTLE);
  pdf.text("SCAN TO VERIFY", qx + 37, y + 88, { align: "center" });
  pdf.text("THIS REPORT", qx + 37, y + 98, { align: "center" });
  y += 110;

  // Meta grid under signatures
  const verifyMeta: Array<[string, string]> = [
    ["REPORT ID", data.meta.reportId],
    ["GENERATED", formatDateTimeIst(data.meta.generatedAt)],
    ["VERSION", "1.0 · Final"],
    ["VERIFY AT", shortenUrl(verifyUrl)],
  ];
  const vmCols = 4;
  const vmW = CONTENT_W / vmCols;
  pdf.setDrawColor(BORDER);
  pdf.setFillColor(BORDER);
  pdf.rect(MARGIN_X, y, CONTENT_W, 42, "F");
  verifyMeta.forEach((row, i) => {
    const x = MARGIN_X + i * vmW;
    pdf.setFillColor(WHITE);
    pdf.rect(x + (i === 0 ? 0 : 1), y, vmW - (i === 0 ? 0 : 1), 42, "F");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(6.5);
    pdf.setTextColor(SUBTLE);
    pdf.text(row[0], x + 10, y + 14);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9.5);
    pdf.setTextColor(INK);
    pdf.text(truncate(pdf, row[1], vmW - 18), x + 10, y + 30);
  });
  y += 56;

  pdf.setDrawColor(BORDER);
  pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  y += 16;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7.5);
  pdf.setTextColor(INK);
  pdf.text(
    "GENERATED BY AWARECAMPUS — STUDENT AWARENESS PROGRAMME PLATFORM",
    MARGIN_X,
    y,
  );
  y += 14;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(MUTED);
  const disclaimer = [
    "This report is generated from programme participation and learning analytics. It is a point-in-time export intended to support institutional reporting and should be reviewed alongside the institution's own policies and documentation. AwareCampus does not certify NAAC grades, government approvals, or regulatory compliance.",
    "AwareCampus is an independent education technology platform that helps educational institutions deliver structured student awareness programmes. It is not affiliated with or endorsed by any government authority, university, accreditation body, or regulatory agency unless explicitly stated in a separate written agreement.",
  ];
  for (const line of disclaimer) {
    const lines = pdf.splitTextToSize(line, CONTENT_W);
    pdf.text(lines, MARGIN_X, y);
    y += lines.length * 11 + 6;
  }

  drawFooter(pdf, data);
}

function drawMetricGrid(
  pdf: JsPdf,
  items: Array<{ label: string; value: string; detail: string }>,
  x0: number,
  y0: number,
  cols: number,
  cellH: number,
) {
  const gap = 1;
  const cellW = (CONTENT_W - gap * (cols - 1)) / cols;
  const rows = Math.ceil(items.length / cols);
  pdf.setFillColor(BORDER);
  pdf.rect(x0, y0, CONTENT_W, rows * cellH + gap * (rows - 1), "F");

  items.forEach((item, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = x0 + col * (cellW + gap);
    const y = y0 + row * (cellH + gap);
    pdf.setFillColor(WHITE);
    pdf.rect(x, y, cellW, cellH, "F");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(7);
    pdf.setTextColor(SUBTLE);
    pdf.text(item.label, x + 12, y + 16);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(22);
    pdf.setTextColor(INK);
    pdf.text(item.value, x + 12, y + 42);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.setTextColor(SUBTLE);
    pdf.text(truncate(pdf, item.detail, cellW - 24), x + 12, y + 58);
  });
}

function drawSignatureBlock(
  pdf: JsPdf,
  x: number,
  y: number,
  w: number,
  title: string,
  subtitle: string,
) {
  pdf.setDrawColor(NAVY);
  pdf.line(x, y + 36, x + w - 10, y + 36);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  pdf.setTextColor(INK);
  pdf.text(title, x, y + 50);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8.5);
  pdf.setTextColor(SUBTLE);
  pdf.text(subtitle, x, y + 64);
  pdf.text("Date: ___________________", x, y + 78);
}

function sectionHeading(
  pdf: JsPdf,
  title: string,
  section: string,
  y: number,
) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(13);
  pdf.setTextColor(INK);
  pdf.text(title, MARGIN_X, y + 12);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(SUBTLE);
  pdf.text(section, PAGE_W - MARGIN_X, y + 12, { align: "right" });
  pdf.setDrawColor(NAVY);
  pdf.setLineWidth(1.5);
  pdf.line(MARGIN_X, y + 18, PAGE_W - MARGIN_X, y + 18);
  pdf.setLineWidth(0.5);
}

function drawFooter(pdf: JsPdf, data: ReportData) {
  const y = PAGE_H - 22;
  pdf.setDrawColor(BORDER);
  pdf.line(MARGIN_X, y - 10, PAGE_W - MARGIN_X, y - 10);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(SUBTLE);
  const left = `${data.college.name} · Academic Year ${data.meta.academicYear}`;
  const right = `Report ${data.meta.reportId} · Generated ${formatLongDate(data.meta.generatedAt)}`;
  pdf.text(truncate(pdf, left, CONTENT_W * 0.48), MARGIN_X, y);
  pdf.text(truncate(pdf, right, CONTENT_W * 0.48), PAGE_W - MARGIN_X, y, {
    align: "right",
  });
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
