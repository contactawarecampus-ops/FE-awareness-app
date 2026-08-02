"use client";

import Link from "next/link";
import { Download, Lock, Mail } from "lucide-react";
import { ProgressBar } from "@/components/brand/badges";
import { StudentsTable } from "@/components/college/students-table";
import { Button } from "@/components/ui/button";
import { errorMessage, useCollegeDashboard } from "@/lib/college/queries";

function deptLabel(department: string | null, year: string | null) {
  if (department && year) return `${department} · ${year}`;
  if (department) return department;
  if (year) return `Year ${year}`;
  return "—";
}

export default function CollegeDashboardPage() {
  const { data, error, isPending, isFetching } = useCollegeDashboard();
  const loading = isPending || (isFetching && !data);
  const errorText = error
    ? errorMessage(error, "Could not load overview")
    : null;

  const funnelMax = Math.max(1, data?.funnel[0]?.value ?? 0);
  const summary = data?.summary;

  const previewRows =
    data?.studentsPreview.map((s) => ({
      id: s.id,
      name: `${s.firstName} ${s.lastName}`.trim(),
      email: s.email,
      dept: deptLabel(s.department, s.year),
      modules: `${s.modulesDone} / ${s.modulesTotal}`,
      status: s.status,
      cert: s.certificateCode ?? "—",
    })) ?? [];

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.13em] text-subtle">
            Outcome dashboard
          </p>
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[34px]">
            {data?.college.name ?? (loading ? "Loading…" : "Your college")}
          </h1>
          <p className="mt-1 text-[14px] text-body">
            {data
              ? `${data.invited.toLocaleString()} invited · ${data.summary.enrolled.toLocaleString()} enrolled · ${data.course.title}`
              : "Aggregate outcomes for your programme"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className="h-9 rounded-[10px] bg-card px-4"
            render={<Link href="/college/invitations" />}
            nativeButton={false}
          >
            <Mail data-icon="inline-start" />
            Invite CSV
          </Button>
          <Button
            className="h-9 rounded-[10px] px-4"
            render={<Link href="/college/reports" />}
            nativeButton={false}
          >
            <Download data-icon="inline-start" />
            Export programme reports
          </Button>
        </div>
      </header>

      {errorText ? (
        <div className="rounded-[14px] border border-apricot/40 bg-apricot-soft p-4 text-[14px] text-apricot-fg">
          {errorText}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Started"
          value={summary ? `${summary.startedPct}%` : "—"}
          detail={
            summary
              ? `${summary.startedCount.toLocaleString()} of ${summary.enrolled.toLocaleString()} enrolled`
              : "No data"
          }
        />
        <StatCard
          label="Completed"
          value={summary ? `${summary.completedPct}%` : "—"}
          detail={
            summary
              ? `${summary.completedCount.toLocaleString()} finished all modules`
              : "No data"
          }
        />
        <StatCard
          label="Passed"
          value={summary ? `${summary.passedPct}%` : "—"}
          detail={
            summary
              ? `${summary.passedCount.toLocaleString()} certified`
              : "No data"
          }
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-[16px] border border-border bg-card p-5 sm:p-6">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">
                Completion funnel
              </h2>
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
            {(data?.funnel ?? []).map((step) => {
              const pct = Math.round((step.value / funnelMax) * 100);
              return (
                <div key={step.label}>
                  <div className="mb-1.5 flex items-center justify-between text-[13px]">
                    <span
                      className={
                        step.warn
                          ? "font-medium text-apricot-fg"
                          : "text-body"
                      }
                    >
                      {step.label}
                      {step.warn ? (
                        <span className="ml-1.5 text-[11px] text-apricot">
                          · largest drop
                        </span>
                      ) : null}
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
            {!loading && (data?.funnel.length ?? 0) === 0 ? (
              <p className="text-[13px] text-subtle">No enrolment data yet.</p>
            ) : null}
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
            {(data?.byDepartment ?? []).map((dept) => (
              <div key={dept.name}>
                <div className="mb-1.5 flex items-center justify-between text-[13px]">
                  <span
                    className={
                      dept.warn
                        ? "font-medium text-apricot-fg"
                        : "text-body"
                    }
                  >
                    {dept.name} · {dept.enrolled}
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
            {!loading && (data?.byDepartment.length ?? 0) === 0 ? (
              <p className="text-[13px] text-subtle">
                No department breakdown yet.
              </p>
            ) : null}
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
        <StudentsTable students={previewRows} loading={loading && !data} />
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-[16px] border border-border bg-card p-5">
      <span className="text-[11px] font-medium uppercase tracking-wider text-subtle">
        {label}
      </span>
      <span className="font-display text-[32px] leading-none text-ink">
        {value}
      </span>
      <span className="text-[12.5px] text-subtle">{detail}</span>
    </div>
  );
}
