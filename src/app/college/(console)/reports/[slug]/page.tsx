"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Download, FileText, Lock } from "lucide-react";
import { ProgressBar, ProgressRing } from "@/components/brand/badges";
import { Button } from "@/components/ui/button";
import { downloadProgrammeReportPdf } from "@/lib/college/download-report-pdf";
import { normalizeProgrammeReport } from "@/lib/college/normalize-programme-report";
import { errorMessage, useCollegeReport } from "@/lib/college/queries";
import { buildReportRecommendations } from "@/lib/college/report-recommendations";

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

  const summary = data?.summary;
  const funnel = data?.funnel ?? [];
  const byDepartment = data?.byDepartment ?? [];
  const funnelMax = Math.max(1, funnel[0]?.value ?? 0);
  const invitedBase = Math.max(data?.invited ?? 0, summary?.enrolled ?? 0, 1);
  const completionOfInvited = summary
    ? Math.round((summary.completedCount / invitedBase) * 100)
    : 0;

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

  const summaryCopy = data
    ? `${completionOfInvited}% of enrolled students completed the programme. Module and department outcomes below are ready for export.`
    : loading
      ? "Loading outcome report…"
      : "Outcome report unavailable.";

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

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <Link
          href="/college/reports"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-verdant hover:underline"
        >
          <ArrowLeft className="size-3.5" />
          All awareness programmes
        </Link>
      </div>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.13em] text-subtle">
            Outcome report · Live
          </p>
          <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
            {data?.course.title ?? (loading ? "Loading…" : "Programme report")}
          </h1>
          <p className="mt-1 text-[14px] text-body">
            {data ? data.college.name : loading ? "…" : "Your college"}
            {data?.meta.reportId ? (
              <span className="text-subtle"> · {data.meta.reportId}</span>
            ) : null}
          </p>
        </div>
        <Button
          className="h-9 shrink-0 rounded-[10px] px-4"
          disabled={!data || pdfBusy}
          onClick={() => void handleDownloadPdf()}
        >
          <Download data-icon="inline-start" />
          {pdfBusy ? "Preparing…" : "Download PDF"}
        </Button>
      </header>

      {errorText ? (
        <div className="rounded-[14px] border border-apricot/40 bg-apricot-soft p-4 text-[14px] text-apricot-fg">
          {errorText}
        </div>
      ) : null}
      {pdfError ? (
        <div className="rounded-[14px] border border-apricot/40 bg-apricot-soft p-4 text-[14px] text-apricot-fg">
          {pdfError}
        </div>
      ) : null}

      <article className="overflow-hidden rounded-[18px] border border-border bg-card shadow-[0_8px_30px_rgba(16,21,28,0.06)]">
        <div className="border-b border-border bg-mint/50 px-6 py-5">
          <div className="mb-1 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-verdant">
            <FileText className="size-3.5" />
            Executive summary
          </div>
          <p className="font-display text-[19px] leading-snug text-ink">
            {summaryCopy}
          </p>
          <p className="mt-2 text-[13px] text-body">
            Download the PDF for the full accreditation-ready outcome report
            (overview, learning journey, department table, compliance &amp;
            signatures).
          </p>
        </div>

        <div className="grid gap-6 border-b border-border px-6 py-6 sm:grid-cols-3">
          <RingStat label="Started" value={summary?.startedPct ?? 0} />
          <RingStat label="Completed" value={summary?.completedPct ?? 0} />
          <RingStat label="Passed" value={summary?.passedPct ?? 0} />
        </div>

        <div className="border-b border-border px-6 py-6">
          <h2 className="mb-4 text-[14px] font-semibold text-ink">
            Completion by module
          </h2>
          <div className="flex flex-col gap-3.5">
            {funnel.map((step) => {
              const stepPct = Math.round((step.value / funnelMax) * 100);
              return (
                <div key={step.label}>
                  <div className="mb-1.5 flex items-center justify-between text-[13px]">
                    <span className="text-body">{step.label}</span>
                    <span className="font-mono text-[12px] text-subtle">
                      {step.value.toLocaleString()} ({stepPct}%)
                    </span>
                  </div>
                  <ProgressBar
                    value={stepPct}
                    barClassName={step.warn ? "bg-apricot" : undefined}
                  />
                </div>
              );
            })}
            {!loading && funnel.length === 0 ? (
              <p className="text-[13px] text-subtle">No enrolment data yet.</p>
            ) : null}
          </div>
        </div>

        <div className="border-b border-border px-6 py-6">
          <h2 className="mb-4 text-[14px] font-semibold text-ink">
            Completion by department
          </h2>
          <div className="flex flex-col gap-3.5">
            {byDepartment.map((dept) => (
              <div key={dept.name}>
                <div className="mb-1.5 flex items-center justify-between text-[13px]">
                  <span className="text-body">{dept.name}</span>
                  <span className="font-mono text-[12px] font-semibold text-deep">
                    {dept.pct}%
                  </span>
                </div>
                <ProgressBar
                  value={dept.pct}
                  barClassName={dept.warn ? "bg-apricot" : undefined}
                />
              </div>
            ))}
            {!loading && byDepartment.length === 0 ? (
              <p className="text-[13px] text-subtle">
                No department breakdown yet.
              </p>
            ) : null}
          </div>
        </div>

        <div className="border-b border-border px-6 py-6">
          <h2 className="mb-4 text-[14px] font-semibold text-ink">
            Recommendations
          </h2>
          <ol className="flex list-decimal flex-col gap-2.5 pl-4 text-[13.5px] leading-relaxed text-body">
            {recommendations.map((rec) => (
              <li key={rec}>{rec}</li>
            ))}
          </ol>
        </div>

        <div className="bg-privacy-soft px-6 py-5">
          <div className="mb-2 flex items-center gap-2 text-[12.5px] font-semibold text-privacy-fg">
            <Lock className="size-3.5" />
            Privacy statement (included in all exports)
          </div>
          <p className="text-[12.5px] leading-relaxed text-body">
            This report contains aggregate completion metrics only. It does not
            include individual quiz answers, per-question scores, anonymous
            student questions, or any health-related personal data. AwareCampus
            never collects HIV status, test results, sexual history, or medical
            records.
          </p>
        </div>
      </article>

      <p className="text-center text-[13px] text-subtle">
        Need a custom format?{" "}
        <Link href="/contact" className="font-medium text-verdant hover:underline">
          Contact us
        </Link>
      </p>
    </div>
  );
}

function RingStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <ProgressRing value={value} size={72} stroke={6} />
      <span className="text-[13px] font-medium text-ink">{label}</span>
    </div>
  );
}
