"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import { generateCertificateQrDataUrl } from "@/components/certificate/qr";
import {
  IconBars,
  IconBuilding,
  IconCap,
  IconChartBox,
  IconCheck,
  IconClipboard,
  IconClock,
  IconDocCheck,
  IconGovBuilding,
  IconHeartPin,
  IconMedal,
  IconPeople,
  IconSearch,
  IconShield,
  IconShieldCheck,
  IconTimer,
  IconTrend,
} from "@/components/college/report-icons";
import { downloadProgrammeReportPdf } from "@/lib/college/download-report-pdf";
import { normalizeProgrammeReport } from "@/lib/college/normalize-programme-report";
import { errorMessage, useCollegeReport } from "@/lib/college/queries";
import { buildReportRecommendations } from "@/lib/college/report-recommendations";

/** Outcome Report.dc.html palette — scoped to this page only. */
const navy = "#0D2B4D";
const red = "#E6322F";
const subtle = "#7086A0";
const body = "#33475C";
const muted = "#5B7189";
const border = "#D3DCE5";
const track = "#EDF1F5";
const soft = "#F3F6F9";
const barSoft = "#E1E7ED";

const COMPLIANCE_TAGS: Array<{
  label: string;
  icon: typeof IconDocCheck;
}> = [
  { label: "NAAC Documentation", icon: IconDocCheck },
  { label: "CSR Reporting", icon: IconHeartPin },
  { label: "Institution Annual Report", icon: IconChartBox },
  { label: "Government Submission", icon: IconGovBuilding },
  { label: "IQAC Records", icon: IconClipboard },
  { label: "Academic Council Review", icon: IconCap },
  { label: "Evidence-Based Reporting", icon: IconSearch },
];

const TRUST_BADGES: Array<{
  label: string;
  solid?: boolean;
  icon: typeof IconShield;
}> = [
  { label: "Privacy First", icon: IconShield },
  { label: "Aggregate Data Only", icon: IconBars },
  { label: "Auto Generated", icon: IconTimer },
  { label: "Accreditation Support", solid: true, icon: IconCheck },
];

const IMPACT_ICONS: Record<string, typeof IconMedal> = {
  "Certificates Issued": IconMedal,
  "Students Reached": IconPeople,
  "Departments Covered": IconBuilding,
  "Completion Rate": IconTrend,
  "Est. Learning Hours": IconClock,
};

export default function CollegeProgrammeReportPage() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const { data: raw, error, isPending, isFetching } = useCollegeReport(slug);
  const data = raw ? normalizeProgrammeReport(raw) : undefined;
  const loading = isPending || (isFetching && !data);
  const errorText = error
    ? errorMessage(error, "Could not load report")
    : null;

  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [generatedQr, setGeneratedQr] = useState<string | null>(null);

  const summary = data?.summary;
  const funnel = data?.funnel ?? [];
  const byDepartment = [...(data?.byDepartment ?? [])].sort(
    (a, b) => b.pct - a.pct,
  );
  const invitedBase = Math.max(data?.invited ?? 0, summary?.enrolled ?? 0, 1);
  const completionOfInvited = summary
    ? Math.round((summary.completedCount / invitedBase) * 100)
    : 0;

  const appUrl = (
    process.env.NEXT_PUBLIC_APP_URL || "https://www.awarecampus.com"
  ).replace(/\/$/, "");
  const verifyUrl = data
    ? `${appUrl}/v/${encodeURIComponent(data.meta.reportId)}/${encodeURIComponent(data.course.slug)}`
    : "";
  const qrDataUrl = verifyUrl ? generatedQr : null;

  useEffect(() => {
    if (!verifyUrl) return;
    let cancelled = false;
    void generateCertificateQrDataUrl(verifyUrl, { dark: "#0D2B4D" })
      .then((url) => {
        if (!cancelled) setGeneratedQr(url);
      })
      .catch(() => {
        if (!cancelled) setGeneratedQr(null);
      });
    return () => {
      cancelled = true;
    };
  }, [verifyUrl]);

  const recommendations = data
    ? buildReportRecommendations({
        enrolled: summary!.enrolled,
        invited: data.invited,
        completedCount: summary!.completedCount,
        completedPct: completionOfInvited,
        passedCount: data.reportMetrics.certificatesIssued,
        avgScore: data.reportMetrics.avgScore,
        institutionAvgPct: completionOfInvited,
        byDepartment,
        largestDropOff: data.reportMetrics.largestDropOff,
        assessmentPassRate: data.reportMetrics.assessmentPassRate,
      })
    : [];

  const avgDeptCompletion =
    byDepartment.length > 0
      ? Math.round(
          byDepartment.reduce((s, d) => s + d.pct, 0) / byDepartment.length,
        )
      : 0;

  async function handleDownloadPdf() {
    if (!raw) return;
    setPdfBusy(true);
    setPdfError(null);
    try {
      await downloadProgrammeReportPdf(
        raw,
        `awarecampus-${raw.course.slug}-report.pdf`,
      );
    } catch {
      setPdfError("Could not generate PDF. Try again.");
    } finally {
      setPdfBusy(false);
    }
  }

  const generatedLabel = data
    ? new Date(data.meta.generatedAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      })
    : "—";

  const metaCells: Array<{ label: string; value: string }> = data
    ? [
        { label: "Academic Year", value: data.meta.academicYear },
        {
          label: "Programme",
          value: data.meta.programme || "Student Health & Wellbeing",
        },
        { label: "Course", value: data.course.title },
        { label: "Report Generated", value: generatedLabel },
      ]
    : [];

  const overviewCards = data
    ? [
        {
          label: "Students Invited",
          value: data.invited.toLocaleString("en-IN"),
          detail:
            data.reportMetrics.departmentsParticipated > 0
              ? `Across ${data.reportMetrics.departmentsParticipated} departments`
              : "Invitation records",
        },
        {
          label: "Students Started",
          value: summary!.startedCount.toLocaleString("en-IN"),
          detail: `${Math.round((summary!.startedCount / invitedBase) * 100)}% of those invited`,
        },
        {
          label: "Students Completed",
          value: summary!.completedCount.toLocaleString("en-IN"),
          detail: `${completionOfInvited}% of those invited`,
        },
        {
          label: "Certificates Issued",
          value: data.reportMetrics.certificatesIssued.toLocaleString("en-IN"),
          detail: "Individually verifiable",
        },
        {
          label: "Departments Participated",
          value: data.reportMetrics.departmentsParticipated.toLocaleString(
            "en-IN",
          ),
          detail:
            data.reportMetrics.departmentsParticipated > 0
              ? "With enrolled students"
              : "None yet",
        },
        ...(data.reportMetrics.avgLearningHours != null
          ? [
              {
                label: "Estimated Learning Hours",
                value: String(data.reportMetrics.avgLearningHours),
                detail: "Designed programme length per completing student",
              },
            ]
          : []),
      ]
    : [];

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 pb-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/college/reports"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium hover:underline"
          style={{ color: navy }}
        >
          <ArrowLeft className="size-3.5" />
          All awareness programmes
        </Link>
        <button
          type="button"
          disabled={!data || pdfBusy}
          onClick={() => void handleDownloadPdf()}
          className="inline-flex h-9 items-center justify-center gap-2 rounded-[2px] px-4 text-[13px] font-semibold text-white disabled:opacity-50"
          style={{ backgroundColor: navy }}
        >
          <Download className="size-3.5" />
          {pdfBusy ? "Preparing…" : "Download PDF"}
        </button>
      </div>

      {errorText ? (
        <div className="rounded-[2px] border border-apricot/40 bg-apricot-soft p-4 text-[14px] text-apricot-fg">
          {errorText}
        </div>
      ) : null}
      {pdfError ? (
        <div className="rounded-[2px] border border-apricot/40 bg-apricot-soft p-4 text-[14px] text-apricot-fg">
          {pdfError}
        </div>
      ) : null}

      <article
        className="overflow-hidden border bg-white"
        style={{ borderColor: border }}
      >
        {/* Institution header */}
        <div className="px-5 pt-6 sm:px-7">
          <div
            className="flex flex-col gap-5 pb-5 sm:flex-row sm:items-start sm:justify-between"
            style={{ borderBottom: `3px solid ${navy}` }}
          >
            <div className="flex items-start gap-4">
              <div
                className="grid size-14 shrink-0 place-items-center rounded-[3px] border border-dashed"
                style={{ borderColor: "#CFD9E4" }}
              >
                <span
                  className="text-center text-[6.5px] font-semibold uppercase leading-tight tracking-[0.1em]"
                  style={{ color: "#9AABBD" }}
                >
                  College
                  <br />
                  Logo
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span
                  className="text-[9px] font-bold uppercase tracking-[0.16em]"
                  style={{ color: red }}
                >
                  Outcome Report
                </span>
                <h1
                  className="text-[20px] font-bold leading-tight tracking-tight sm:text-[22px]"
                  style={{ color: navy }}
                >
                  {data?.college.name ??
                    (loading ? "Loading…" : "Your college")}
                </h1>
                {data?.meta.reportId ? (
                  <p
                    className="text-[11px] font-medium"
                    style={{ color: muted }}
                  >
                    Report {data.meta.reportId}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p
                className="text-[8px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: subtle }}
              >
                Prepared by
              </p>
              <p
                className="mt-1 text-[14px] font-extrabold tracking-tight"
                style={{ color: navy }}
              >
                AwareCampus
              </p>
              <p
                className="mt-0.5 text-[9.5px] leading-snug"
                style={{ color: subtle }}
              >
                Institutional Student Awareness
                <br />
                Programme Platform
              </p>
            </div>
          </div>

          {/* Meta strip */}
          {metaCells.length > 0 ? (
            <div
              className="grid gap-0"
              style={{
                gridTemplateColumns: `repeat(${metaCells.length}, minmax(0, 1fr))`,
                borderBottom: `1px solid ${border}`,
              }}
            >
              {metaCells.map((cell, i) => (
                <div
                  key={cell.label}
                  className="flex flex-col gap-1.5 px-0 py-3.5 sm:px-4"
                  style={{
                    borderLeft: i === 0 ? undefined : `1px solid ${border}`,
                    paddingLeft: i === 0 ? 0 : undefined,
                  }}
                >
                  <span
                    className="text-[7.5px] font-semibold uppercase tracking-[0.13em]"
                    style={{ color: subtle }}
                  >
                    {cell.label}
                  </span>
                  <span
                    className="text-[13px] font-semibold leading-snug"
                    style={{ color: navy }}
                  >
                    {cell.value}
                  </span>
                </div>
              ))}
            </div>
          ) : null}

          {/* Trust badges */}
          <div className="flex flex-wrap gap-2 py-3.5">
            {TRUST_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.05em]"
                  style={
                    badge.solid
                      ? {
                          backgroundColor: navy,
                          borderColor: navy,
                          color: "#fff",
                        }
                      : {
                          backgroundColor: soft,
                          borderColor: border,
                          color: navy,
                        }
                  }
                >
                  <Icon size={11} />
                  {badge.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Executive summary */}
        <div className="px-5 pb-6 pt-2 sm:px-7">
          <p
            className="text-[9px] font-bold uppercase tracking-[0.16em]"
            style={{ color: red }}
          >
            Executive Summary
          </p>
          <div className="mt-3.5 flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-8">
            <div className="flex min-w-0 flex-1 flex-col gap-3.5">
              <h2
                className="text-[22px] font-bold leading-snug tracking-tight sm:text-[26px]"
                style={{ color: navy }}
              >
                {data
                  ? `${completionOfInvited}% of invited students successfully completed the ${data.course.title}.`
                  : loading
                    ? "Loading outcome report…"
                    : "Outcome report unavailable."}
              </h2>
              <p
                className="max-w-[52ch] text-[13px] leading-relaxed"
                style={{ color: body }}
              >
                This report provides institution-level learning outcomes that
                can support accreditation documentation, compliance files, and
                annual reporting. All figures are drawn from platform records
                and are presented in aggregate only.
              </p>
            </div>
            <div
              className="flex w-full shrink-0 flex-col gap-0.5 px-5 py-5 lg:w-[196px]"
              style={{ backgroundColor: navy }}
            >
              <span
                className="text-[8px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: "#8FA6BE" }}
              >
                Completion Rate
              </span>
              <div className="mt-2 flex items-baseline gap-0.5">
                <span className="text-[52px] font-extrabold leading-none tracking-tight text-white">
                  {data ? completionOfInvited : "—"}
                </span>
                <span
                  className="text-[22px] font-bold"
                  style={{ color: red }}
                >
                  %
                </span>
              </div>
              <p
                className="mt-3 border-t pt-3 text-[10.5px] leading-snug"
                style={{ borderColor: "rgba(255,255,255,0.16)", color: "#B5C4D4" }}
              >
                {data
                  ? `${summary!.completedCount.toLocaleString("en-IN")} of ${invitedBase.toLocaleString("en-IN")} invited students completed all modules and the final assessment.`
                  : "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Institution overview */}
        <Section title="Institution Overview" index="01">
          <div
            className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3"
            style={{ backgroundColor: border, border: `1px solid ${border}` }}
          >
            {overviewCards.map((card) => (
              <div
                key={card.label}
                className="flex flex-col gap-1.5 bg-white px-4 py-4"
              >
                <span
                  className="text-[8px] font-semibold uppercase tracking-[0.13em]"
                  style={{ color: subtle }}
                >
                  {card.label}
                </span>
                <span
                  className="text-[28px] font-bold tracking-tight"
                  style={{ color: navy }}
                >
                  {card.value}
                </span>
                <span className="text-[9.5px]" style={{ color: subtle }}>
                  {card.detail}
                </span>
              </div>
            ))}
            {loading && overviewCards.length === 0 ? (
              <div className="bg-white px-4 py-6 text-[13px]" style={{ color: subtle }}>
                Loading metrics…
              </div>
            ) : null}
          </div>
        </Section>

        {/* Learning journey */}
        <Section title="Learning Journey" index="02">
          <p className="mb-3.5 text-[12px] leading-relaxed" style={{ color: body }}>
            {data
              ? `Student progression through each stage of the programme, as a proportion of the ${invitedBase.toLocaleString("en-IN")} students invited.`
              : "Module progression will appear once enrolment data is available."}
          </p>
          <div
            className="flex flex-col border-b-0"
            style={{ border: `1px solid ${border}` }}
          >
            {funnel.map((step, i) => {
              const stepPct = Math.round((step.value / invitedBase) * 100);
              const isLast = i === funnel.length - 1;
              return (
                <div
                  key={step.label}
                  className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_88px] items-center gap-3 border-b px-4 py-2.5 sm:grid-cols-[150px_1fr_108px]"
                  style={{
                    borderColor: border,
                    backgroundColor: isLast ? soft : undefined,
                  }}
                >
                  <span
                    className={`text-[11.5px] ${isLast ? "font-bold" : "font-semibold"}`}
                    style={{ color: navy }}
                  >
                    {step.label}
                  </span>
                  <div
                    className="h-3.5"
                    style={{ backgroundColor: isLast ? barSoft : track }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: `${Math.min(100, stepPct)}%`,
                        backgroundColor: isLast ? red : navy,
                      }}
                    />
                  </div>
                  <span
                    className={`text-right text-[11px] tabular-nums ${isLast ? "font-bold" : "font-semibold"}`}
                    style={{ color: isLast ? red : navy }}
                  >
                    {step.value.toLocaleString("en-IN")} · {stepPct}%
                  </span>
                </div>
              );
            })}
            {!loading && funnel.length === 0 ? (
              <p className="px-4 py-4 text-[13px]" style={{ color: subtle }}>
                No enrolment data yet.
              </p>
            ) : null}
          </div>
          {data &&
          (data.reportMetrics.largestDropOff ||
            data.reportMetrics.assessmentAttempted > 0) ? (
            <div
              className="mt-2.5 flex flex-col gap-1 sm:flex-row sm:gap-5"
              style={{ color: subtle }}
            >
              {data.reportMetrics.largestDropOff ? (
                <p className="text-[9.5px]">
                  Largest single drop-off:{" "}
                  {data.reportMetrics.largestDropOff.fromLabel} to{" "}
                  {data.reportMetrics.largestDropOff.toLabel} (
                  {data.reportMetrics.largestDropOff.drop.toLocaleString(
                    "en-IN",
                  )}{" "}
                  students).
                </p>
              ) : null}
              {data.reportMetrics.assessmentAttempted > 0 ? (
                <p className="text-[9.5px]">
                  Assessment pass rate among those attempting:{" "}
                  {data.reportMetrics.assessmentPassRate}%.
                </p>
              ) : null}
            </div>
          ) : null}
        </Section>

        {/* Department performance */}
        <Section title="Department Performance" index="03">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr style={{ backgroundColor: navy }}>
                  {(
                    [
                      "Rank",
                      "Department",
                      "Completion",
                      "Certified",
                      ...(byDepartment.some((d) => d.avgScore != null)
                        ? (["Avg Score"] as const)
                        : []),
                    ] as const
                  ).map((h) => (
                    <th
                      key={h}
                      className={`px-3 py-2.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-white ${
                        h === "Certified" || h === "Avg Score"
                          ? "text-right"
                          : ""
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {byDepartment.map((dept, i) => {
                  const isTop = i === 0;
                  return (
                    <tr
                      key={dept.name}
                      className="border-b"
                      style={{
                        borderColor: border,
                        backgroundColor: isTop ? soft : undefined,
                      }}
                    >
                      <td
                        className="px-3 py-2.5 text-[11px] font-bold"
                        style={{ color: isTop ? red : subtle }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </td>
                      <td
                        className={`px-3 py-2.5 text-[11.5px] ${isTop ? "font-bold" : "font-medium"}`}
                        style={{ color: navy }}
                      >
                        {dept.name}
                        {isTop ? (
                          <span
                            className="ml-2 inline-block rounded-[2px] px-1.5 py-0.5 align-middle text-[7px] font-bold uppercase tracking-[0.09em] text-white"
                            style={{ backgroundColor: red }}
                          >
                            Top performing
                          </span>
                        ) : null}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-2">
                          <div
                            className="h-2.5 flex-1"
                            style={{
                              backgroundColor: isTop ? barSoft : track,
                            }}
                          >
                            <div
                              className="h-full"
                              style={{
                                width: `${Math.min(100, dept.pct)}%`,
                                backgroundColor: isTop ? red : navy,
                              }}
                            />
                          </div>
                          <span
                            className="w-8 text-right text-[10.5px] font-bold tabular-nums"
                            style={{ color: navy }}
                          >
                            {dept.pct}%
                          </span>
                        </div>
                      </td>
                      <td
                        className="px-3 py-2.5 text-right text-[10.5px] tabular-nums"
                        style={{ color: body }}
                      >
                        {dept.certifiedPct ?? dept.pct}%
                      </td>
                      {byDepartment.some((d) => d.avgScore != null) ? (
                        <td
                          className="px-3 py-2.5 text-right text-[10.5px] tabular-nums"
                          style={{ color: body }}
                        >
                          {dept.avgScore != null ? Math.round(dept.avgScore) : "—"}
                        </td>
                      ) : null}
                    </tr>
                  );
                })}
                {byDepartment.length > 0 ? (
                  <tr
                    className="border-b"
                    style={{ borderColor: border, backgroundColor: soft }}
                  >
                    <td className="px-3 py-2.5" />
                    <td
                      className="px-3 py-2.5 text-[11px] font-bold"
                      style={{ color: navy }}
                    >
                      Institution average
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-2.5 flex-1"
                          style={{ backgroundColor: barSoft }}
                        >
                          <div
                            className="h-full"
                            style={{
                              width: `${Math.min(100, avgDeptCompletion)}%`,
                              backgroundColor: navy,
                            }}
                          />
                        </div>
                        <span
                          className="w-8 text-right text-[10.5px] font-bold tabular-nums"
                          style={{ color: navy }}
                        >
                          {avgDeptCompletion}%
                        </span>
                      </div>
                    </td>
                    <td
                      className="px-3 py-2.5 text-right text-[10.5px] font-bold tabular-nums"
                      style={{ color: navy }}
                    >
                      {avgDeptCompletion}%
                    </td>
                    {byDepartment.some((d) => d.avgScore != null) ? (
                      <td
                        className="px-3 py-2.5 text-right text-[10.5px] font-bold tabular-nums"
                        style={{ color: navy }}
                      >
                        {(() => {
                          const scores = byDepartment
                            .map((d) => d.avgScore)
                            .filter((s): s is number => s != null);
                          return scores.length > 0
                            ? Math.round(
                                scores.reduce((a, b) => a + b, 0) /
                                  scores.length,
                              )
                            : "—";
                        })()}
                      </td>
                    ) : null}
                  </tr>
                ) : null}
              </tbody>
            </table>
            {!loading && byDepartment.length === 0 ? (
              <p className="py-4 text-[13px]" style={{ color: subtle }}>
                No department breakdown yet.
              </p>
            ) : null}
          </div>
        </Section>

        {/* Institution impact */}
        <Section title="Institution Impact" index="04">
          <div
            className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3"
            style={{ backgroundColor: border, border: `1px solid ${border}` }}
          >
            {(data
              ? [
                  {
                    value: data.reportMetrics.certificatesIssued.toLocaleString(
                      "en-IN",
                    ),
                    label: "Certificates Issued",
                    privacy: false as const,
                  },
                  {
                    value: summary!.startedCount.toLocaleString("en-IN"),
                    label: "Students Reached",
                    privacy: false as const,
                  },
                  {
                    value:
                      data.reportMetrics.departmentsParticipated.toLocaleString(
                        "en-IN",
                      ),
                    label: "Departments Covered",
                    privacy: false as const,
                  },
                  {
                    value: `${completionOfInvited}%`,
                    label: "Completion Rate",
                    privacy: false as const,
                  },
                  ...(data.reportMetrics.avgLearningHours != null
                    ? [
                        {
                          value: String(data.reportMetrics.avgLearningHours),
                          label: "Est. Learning Hours",
                          privacy: false as const,
                        },
                      ]
                    : []),
                  {
                    value: "Privacy Protected",
                    label:
                      "This report shows aggregate metrics only — no named student rows.",
                    privacy: true as const,
                  },
                ]
              : []
            ).map((card) =>
              card.privacy ? (
                <div
                  key={card.label}
                  className="flex flex-col gap-2.5 px-5 py-5"
                  style={{ backgroundColor: navy }}
                >
                  <IconShieldCheck size={20} light />
                  <span className="text-[20px] font-bold leading-tight text-white">
                    Privacy
                    <br />
                    Protected
                  </span>
                  <span
                    className="text-[10px] leading-snug"
                    style={{ color: "#B5C4D4" }}
                  >
                    {card.label}
                  </span>
                </div>
              ) : (
                <div
                  key={card.label}
                  className="flex flex-col gap-2.5 bg-white px-5 py-5"
                >
                  {(() => {
                    const Icon = IMPACT_ICONS[card.label];
                    return Icon ? <Icon size={20} /> : null;
                  })()}
                  <span
                    className="text-[30px] font-bold tracking-tight"
                    style={{ color: navy }}
                  >
                    {card.value}
                  </span>
                  <span
                    className="text-[10px] font-semibold uppercase tracking-[0.1em]"
                    style={{ color: muted }}
                  >
                    {card.label}
                  </span>
                </div>
              ),
            )}
          </div>
        </Section>

        {/* Recommendations */}
        <Section title="Recommendations" index="05">
          <div className="flex flex-col">
            {recommendations.map((rec, i) => {
              const idx = rec.indexOf(". ");
              const title =
                idx > 0 && idx < 120 ? rec.slice(0, idx + 1) : rec;
              const detail =
                idx > 0 && idx < 120 ? rec.slice(idx + 2) : "";
              return (
                <div
                  key={rec}
                  className="grid grid-cols-[34px_1fr] gap-3.5 border-b py-3.5"
                  style={{ borderColor: border }}
                >
                  <span
                    className="text-[15px] font-bold leading-snug"
                    style={{ color: red }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-1">
                    <span
                      className="text-[12.5px] font-semibold leading-snug"
                      style={{ color: navy }}
                    >
                      {title}
                    </span>
                    {detail ? (
                      <span
                        className="text-[11.5px] leading-relaxed"
                        style={{ color: body }}
                      >
                        {detail}
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* Compliance */}
        <Section title="Compliance & Submission Suitability" index="06">
          <p
            className="mb-3.5 max-w-[70ch] text-[12px] leading-relaxed"
            style={{ color: body }}
          >
            This report is structured to support institutional submissions such
            as IQAC records, annual reports, and related quality documentation.
            Institutions should review figures alongside their own policies
            before filing.
          </p>
          <div
            className="grid grid-cols-2 gap-px lg:grid-cols-4"
            style={{ backgroundColor: border, border: `1px solid ${border}` }}
          >
            {COMPLIANCE_TAGS.map((tag) => {
              const Icon = tag.icon;
              return (
                <div
                  key={tag.label}
                  className="flex flex-col gap-2.5 bg-white px-4 py-4"
                >
                  <Icon size={17} />
                  <span
                    className="text-[11px] font-semibold leading-snug"
                    style={{ color: navy }}
                  >
                    {tag.label}
                  </span>
                </div>
              );
            })}
            <div
              className="flex flex-col justify-center gap-2 px-4 py-4"
              style={{ backgroundColor: soft }}
            >
              <span
                className="text-[8px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: subtle }}
              >
                Data Residency
              </span>
              <span
                className="text-[11px] font-semibold leading-snug"
                style={{ color: navy }}
              >
                Primary database hosted in India
              </span>
            </div>
          </div>
        </Section>

        {/* Privacy */}
        <div className="px-5 pb-7 sm:px-7">
          <div
            className="flex gap-4 border p-5"
            style={{ borderColor: navy }}
          >
            <span className="mt-0.5 shrink-0">
              <IconShieldCheck size={26} />
            </span>
            <div className="flex flex-col gap-2">
              <span
                className="text-[9px] font-bold uppercase tracking-[0.16em]"
                style={{ color: red }}
              >
                Privacy Statement
              </span>
              <p
                className="text-[12.5px] leading-relaxed"
                style={{ color: navy }}
              >
                This report contains aggregate institutional metrics only. No
                individual student identities, assessment responses or personal
                information are included.
              </p>
              <p
                className="text-[11px] leading-relaxed"
                style={{ color: muted }}
              >
                The platform does not record HIV status, test results, sexual
                history or medical records. Questions submitted through the
                anonymous ask channel are stored without a student account link
                and are not designed to be attributed to an individual by the
                institution or by AwareCampus.
              </p>
            </div>
          </div>
        </div>

        {/* Authorisation & Verification */}
        <Section title="Authorisation & Verification" index="07">
          <div className="grid gap-7 pt-2 sm:grid-cols-[1fr_1fr_auto]">
            <SignatureBlock
              title="Principal"
              subtitle={data?.college.name ?? "College"}
            />
            <SignatureBlock
              title="IQAC Coordinator"
              subtitle="Internal Quality Assurance Cell"
            />
            <div className="flex flex-col items-start gap-2">
              <div
                className="grid size-[74px] place-items-center border p-1"
                style={{ borderColor: border }}
              >
                {qrDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt="Scan to verify this report"
                    className="size-full"
                  />
                ) : (
                  <span
                    className="text-center text-[8px] font-semibold uppercase tracking-wider"
                    style={{ color: subtle }}
                  >
                    QR
                  </span>
                )}
              </div>
              <span
                className="text-[8.5px] font-semibold uppercase leading-snug tracking-[0.08em]"
                style={{ color: subtle }}
              >
                Scan to verify
                <br />
                this report
              </span>
              {verifyUrl ? (
                <a
                  href={verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="max-w-[160px] break-all text-[9px] font-medium underline-offset-2 hover:underline"
                  style={{ color: navy }}
                >
                  Open verification link
                </a>
              ) : null}
            </div>
          </div>

          <div
            className="mt-6 grid grid-cols-2 gap-px lg:grid-cols-4"
            style={{ backgroundColor: border, border: `1px solid ${border}` }}
          >
            {(data
              ? [
                  ["Report ID", data.meta.reportId],
                  ["Generated", formatDateTimeIst(data.meta.generatedAt)],
                  ["Version", "1.0 · Final"],
                  [
                    "Verify at",
                    verifyUrl.replace(/^https?:\/\//, ""),
                  ],
                ]
              : [
                  ["Report ID", "—"],
                  ["Generated", "—"],
                  ["Version", "1.0 · Final"],
                  ["Verify at", "—"],
                ]
            ).map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col gap-1 bg-white px-3.5 py-3"
              >
                <span
                  className="text-[7.5px] font-semibold uppercase tracking-[0.13em]"
                  style={{ color: subtle }}
                >
                  {label}
                </span>
                <span
                  className="break-all text-[11px] font-semibold leading-snug"
                  style={{ color: navy }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* Closing */}
        <div
          className="mx-5 mb-7 flex flex-col gap-2.5 border-t pt-5 sm:mx-7"
          style={{ borderColor: border }}
        >
          <span
            className="text-[9px] font-bold uppercase tracking-[0.16em]"
            style={{ color: navy }}
          >
            Generated by AwareCampus — Student Awareness Programme Platform
          </span>
          <p
            className="max-w-[88ch] text-[11px] leading-relaxed"
            style={{ color: muted }}
          >
            This report is generated from programme participation and learning
            analytics. It is a point-in-time export intended to support
            institutional reporting and should be reviewed alongside the
            institution&apos;s own policies and documentation. AwareCampus does
            not certify NAAC grades, government approvals, or regulatory
            compliance.
          </p>
          <p
            className="max-w-[88ch] text-[11px] leading-relaxed"
            style={{ color: muted }}
          >
            AwareCampus is an independent education technology platform that
            helps educational institutions deliver structured student awareness
            programmes. It is not affiliated with or endorsed by any government
            authority, university, accreditation body, or regulatory agency
            unless explicitly stated in a separate written agreement.
          </p>
        </div>
      </article>

      <p className="text-center text-[13px]" style={{ color: subtle }}>
        Need a custom format?{" "}
        <Link
          href="/contact"
          className="font-medium hover:underline"
          style={{ color: navy }}
        >
          Contact us
        </Link>
      </p>
    </div>
  );
}

function SignatureBlock({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex flex-col">
      <div className="h-11" style={{ borderBottom: `1px solid ${navy}` }} />
      <span
        className="mt-2 text-[11px] font-semibold leading-snug"
        style={{ color: navy }}
      >
        {title}
      </span>
      <span className="text-[10px] leading-snug" style={{ color: subtle }}>
        {subtitle}
      </span>
      <span className="text-[10px] leading-snug" style={{ color: subtle }}>
        Date: ___________________
      </span>
    </div>
  );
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

function Section({
  title,
  index,
  children,
}: {
  title: string;
  index: string;
  children: ReactNode;
}) {
  return (
    <section className="px-5 pb-7 sm:px-7">
      <div
        className="mb-3.5 flex items-baseline justify-between pb-2"
        style={{ borderBottom: `2px solid ${navy}` }}
      >
        <h2
          className="text-[15px] font-bold tracking-tight"
          style={{ color: navy }}
        >
          {title}
        </h2>
        <span
          className="text-[9px] font-medium uppercase tracking-[0.08em]"
          style={{ color: subtle }}
        >
          Section {index}
        </span>
      </div>
      {children}
    </section>
  );
}
