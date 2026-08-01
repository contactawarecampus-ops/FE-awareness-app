import Link from "next/link";
import { ProgressBar } from "@/components/brand/badges";
import { COLLEGE_STATS } from "@/lib/data";

export default function CollegeAnalyticsPage() {
  const funnelMax = COLLEGE_STATS.funnel[0].value;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      <header>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">Analytics</h1>
        <p className="mt-1 text-[14px] text-body">
          Department and module completion · no individual drill-down
        </p>
      </header>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-[16px] border border-border bg-card p-5 sm:p-6">
          <h2 className="text-[15px] font-semibold text-ink">Module drop-off</h2>
          <p className="mt-0.5 mb-5 text-[13px] text-subtle">
            Students remaining at each stage
          </p>
          <div className="flex flex-col gap-3">
            {COLLEGE_STATS.funnel.map((step) => {
              const pct = Math.round((step.value / funnelMax) * 100);
              return (
                <div key={step.label} className="flex items-center gap-3">
                  <span className="w-24 shrink-0 text-[12.5px] text-body">
                    {step.label}
                  </span>
                  <ProgressBar
                    value={pct}
                    className="flex-1"
                    barClassName={step.warn ? "bg-apricot" : undefined}
                  />
                  <span className="w-12 text-right font-mono text-[11.5px] text-subtle">
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-[16px] border border-border bg-card p-5 sm:p-6">
          <h2 className="text-[15px] font-semibold text-ink">By department</h2>
          <p className="mt-0.5 mb-5 text-[13px] text-subtle">
            Completion rate comparison
          </p>
          <div className="flex flex-col gap-4">
            {COLLEGE_STATS.byDept.map((dept) => (
              <div key={dept.name}>
                <div className="mb-1.5 flex justify-between text-[13px]">
                  <span className="text-body">{dept.name}</span>
                  <span className="font-semibold text-deep">{dept.pct}%</span>
                </div>
                <ProgressBar
                  value={dept.pct}
                  barClassName={dept.warn ? "bg-apricot" : undefined}
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-[16px] border border-dashed border-border bg-muted/30 p-5 text-center sm:p-8">
        <p className="text-[14px] text-body">
          Cohort comparison and term-over-term trends coming in the next release.
        </p>
        <Link
          href="/college/reports"
          className="mt-2 inline-block text-[13px] font-medium text-verdant hover:underline"
        >
          Export current report instead →
        </Link>
      </section>
    </div>
  );
}
