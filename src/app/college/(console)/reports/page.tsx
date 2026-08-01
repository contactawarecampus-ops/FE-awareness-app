import Link from "next/link";
import { Download, FileText, Lock } from "lucide-react";
import { ProgressBar, ProgressRing } from "@/components/brand/badges";
import { Button } from "@/components/ui/button";
import { COLLEGE_NAME, COLLEGE_STATS } from "@/lib/data";

const RECOMMENDATIONS = [
  "B.E completion (51%) trails other departments — consider a department-specific nudge.",
  "701 certificates issued — share the verification link in your annual compliance filing.",
];

export default function CollegeReportsPage() {
  const summary = `${COLLEGE_STATS.completedPct}% of invited students completed the course. Module and department completion rates are shown below for the Spring 2026 cohort.`;
  const funnelMax = COLLEGE_STATS.funnel[0].value;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.13em] text-subtle">
            Auto-generated · Design 2a
          </p>
          <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
            Outcome report
          </h1>
          <p className="mt-1 text-[14px] text-body">{COLLEGE_NAME} · Spring 2026</p>
        </div>
        <Button className="h-9 shrink-0 rounded-[10px] px-4">
          <Download data-icon="inline-start" />
          Download PDF
        </Button>
      </header>

      <article className="overflow-hidden rounded-[18px] border border-border bg-card shadow-[0_8px_30px_rgba(16,21,28,0.06)]">
        <div className="border-b border-border bg-mint/50 px-6 py-5">
          <div className="mb-1 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-verdant">
            <FileText className="size-3.5" />
            Executive summary
          </div>
          <p className="font-display text-[19px] leading-snug text-ink">{summary}</p>
        </div>

        <div className="grid gap-6 border-b border-border px-6 py-6 sm:grid-cols-3">
          <RingStat label="Started" value={COLLEGE_STATS.startedPct} />
          <RingStat label="Completed" value={COLLEGE_STATS.completedPct} />
          <RingStat label="Passed" value={COLLEGE_STATS.passedPct} />
        </div>

        <div className="border-b border-border px-6 py-6">
          <h2 className="mb-4 text-[14px] font-semibold text-ink">
            Completion by module
          </h2>
          <div className="flex flex-col gap-3.5">
            {COLLEGE_STATS.funnel.map((step) => {
              const pct = Math.round((step.value / funnelMax) * 100);
              return (
                <div key={step.label}>
                  <div className="mb-1.5 flex items-center justify-between text-[13px]">
                    <span className="text-body">{step.label}</span>
                    <span className="font-mono text-[12px] text-subtle">
                      {step.value.toLocaleString()} ({pct}%)
                    </span>
                  </div>
                  <ProgressBar
                    value={pct}
                    barClassName={step.warn ? "bg-apricot" : undefined}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-b border-border px-6 py-6">
          <h2 className="mb-4 text-[14px] font-semibold text-ink">
            Completion by department
          </h2>
          <div className="flex flex-col gap-3.5">
            {COLLEGE_STATS.byDept.map((dept) => (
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
          </div>
        </div>

        <div className="border-b border-border px-6 py-6">
          <h2 className="mb-4 text-[14px] font-semibold text-ink">Recommendations</h2>
          <ol className="flex list-decimal flex-col gap-2.5 pl-4 text-[13.5px] leading-relaxed text-body">
            {RECOMMENDATIONS.map((rec) => (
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
