import Link from "next/link";
import { ProgressBar } from "@/components/brand/badges";
import { COLLEGE_STATS } from "@/lib/data";

const TOPICS = [
  { topic: "HIV transmission", gain: 38, baseline: 48, final: 86 },
  { topic: "STI prevention", gain: 29, baseline: 52, final: 81 },
  { topic: "Consent", gain: 34, baseline: 50, final: 84 },
  { topic: "Stigma & myths", gain: 24, baseline: 58, final: 82 },
];

export default function CollegeAnalyticsPage() {
  const funnelMax = COLLEGE_STATS.funnel[0].value;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      <header>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">Analytics</h1>
        <p className="mt-1 text-[14px] text-body">
          Aggregate learning outcomes · no individual drill-down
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
          {COLLEGE_STATS.funnel.some((s) => s.warn) && (
            <p className="mt-4 rounded-[10px] bg-apricot-soft px-3.5 py-2.5 text-[12.5px] text-apricot-fg">
              Module 3 (Consent) shows the steepest drop — consider a reminder
              nudge before students reach it.
            </p>
          )}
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

      <section className="rounded-[16px] border border-border bg-card p-5 sm:p-6">
        <h2 className="text-[15px] font-semibold text-ink">Knowledge gain by topic</h2>
        <p className="mt-0.5 mb-5 text-[13px] text-subtle">
          Pre- vs post-course aggregate scores · placeholder cohort data
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {TOPICS.map((t) => (
            <div
              key={t.topic}
              className="rounded-[12px] border border-border bg-canvas p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[13.5px] font-medium text-ink">{t.topic}</span>
                <span className="font-mono text-[13px] font-semibold text-verdant">
                  +{t.gain}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-subtle">
                <span>{t.baseline} baseline</span>
                <span>→</span>
                <span>{t.final} final</span>
              </div>
              <ProgressBar value={t.final} className="mt-2.5" />
            </div>
          ))}
        </div>
      </section>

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
