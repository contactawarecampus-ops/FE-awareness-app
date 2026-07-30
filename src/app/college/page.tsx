import Link from "next/link";
import { Download, Lock, Mail, TrendingUp } from "lucide-react";
import { ProgressBar } from "@/components/brand/badges";
import { StudentsTable } from "@/components/college/students-table";
import { Button } from "@/components/ui/button";
import { COLLEGE_NAME, COLLEGE_STATS } from "@/lib/data";

export default function CollegeDashboardPage() {
  const funnelMax = COLLEGE_STATS.funnel[0].value;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.13em] text-subtle">
            Outcome dashboard
          </p>
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[34px]">
            {COLLEGE_NAME}
          </h1>
          <p className="mt-1 text-[14px] text-body">
            {COLLEGE_STATS.invited.toLocaleString()} invited · Spring 2026 cohort
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="h-9 rounded-[10px] bg-card px-4" render={<Link href="/college/invitations" />} nativeButton={false}>
              <Mail data-icon="inline-start" />
              Invite CSV
            </Button>
          <Button className="h-9 rounded-[10px] px-4" render={<Link href="/college/reports" />} nativeButton={false}>
              <Download data-icon="inline-start" />
              Export report
            </Button>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Started"
          value={`${COLLEGE_STATS.startedPct}%`}
          detail={`${COLLEGE_STATS.startedCount.toLocaleString()} students`}
        />
        <StatCard
          label="Completed"
          value={`${COLLEGE_STATS.completedPct}%`}
          detail={`${COLLEGE_STATS.completedCount.toLocaleString()} students`}
        />
        <StatCard
          label="Passed"
          value={`${COLLEGE_STATS.passedPct}%`}
          detail="All module quizzes"
        />
        <StatCard
          label="Knowledge gain"
          value={`+${COLLEGE_STATS.knowledgeGain} pts`}
          detail={`${COLLEGE_STATS.baseline} → ${COLLEGE_STATS.final} avg score`}
          deep
          icon={<TrendingUp className="size-4 text-[#8FCDB8]" />}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-[16px] border border-border bg-card p-5 sm:p-6">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">Completion funnel</h2>
              <p className="mt-0.5 text-[13px] text-subtle">
                Where students drop off across modules
              </p>
            </div>
            <Link
              href="/college/analytics"
              className="text-[12.5px] font-medium text-verdant hover:underline"
            >
              Full analytics →
            </Link>
          </div>
          <div className="flex flex-col gap-3.5">
            {COLLEGE_STATS.funnel.map((step) => {
              const pct = Math.round((step.value / funnelMax) * 100);
              return (
                <div key={step.label}>
                  <div className="mb-1.5 flex items-center justify-between text-[13px]">
                    <span
                      className={
                        step.warn ? "font-medium text-apricot-fg" : "text-body"
                      }
                    >
                      {step.label}
                      {step.warn && (
                        <span className="ml-1.5 text-[11px] text-apricot">
                          · largest drop
                        </span>
                      )}
                    </span>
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
        </section>

        <section className="rounded-[16px] border border-border bg-card p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-[15px] font-semibold text-ink">
              Completion by department
            </h2>
            <p className="mt-0.5 text-[13px] text-subtle">
              Aggregate completion rate · no individual scores
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {COLLEGE_STATS.byDept.map((dept) => (
              <div key={dept.name}>
                <div className="mb-1.5 flex items-center justify-between text-[13px]">
                  <span
                    className={
                      dept.warn ? "font-medium text-apricot-fg" : "text-body"
                    }
                  >
                    {dept.name}
                  </span>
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
        </section>
      </div>

      <section className="rounded-[16px] border border-[#A79EE8]/25 bg-privacy-soft p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2 text-[13px] font-semibold text-privacy-fg">
          <Lock className="size-4" />
          Not available to you
        </div>
        <p className="mb-4 max-w-2xl text-[13.5px] leading-relaxed text-body">
          AwareCampus is built so your college can measure outcomes without
          surveillance. The following are never shown in this console:
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            "Individual quiz answers or scores per question",
            "Wrong answers, retries, or time spent per lesson",
            "Anonymous questions students ask in-app",
            "HIV status, test results, or any health data",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 rounded-[11px] bg-card/80 px-3.5 py-2.5 text-[13px] text-body"
            >
              <span className="mt-0.5 text-privacy">×</span>
              {item}
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-[22px] text-ink">Students</h2>
            <p className="text-[13px] text-subtle">
              Completion status only · no answer access
            </p>
          </div>
          <Link
            href="/college/students"
            className="text-[12.5px] font-medium text-verdant hover:underline"
          >
            View all →
          </Link>
        </div>
        <StudentsTable students={COLLEGE_STATS.students} />
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  detail,
  deep = false,
  icon,
}: {
  label: string;
  value: string;
  detail: string;
  deep?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <div
      className={
        deep
          ? "flex flex-col gap-2 rounded-[16px] bg-deep p-5 text-white"
          : "flex flex-col gap-2 rounded-[16px] border border-border bg-card p-5"
      }
    >
      <div className="flex items-center justify-between">
        <span
          className={
            deep
              ? "text-[11px] font-medium uppercase tracking-wider text-[#8FCDB8]"
              : "text-[11px] font-medium uppercase tracking-wider text-subtle"
          }
        >
          {label}
        </span>
        {icon}
      </div>
      <span
        className={
          deep
            ? "font-display text-[32px] leading-none text-white"
            : "font-display text-[32px] leading-none text-ink"
        }
      >
        {value}
      </span>
      <span className={deep ? "text-[12.5px] text-white/65" : "text-[12.5px] text-subtle"}>
        {detail}
      </span>
    </div>
  );
}
