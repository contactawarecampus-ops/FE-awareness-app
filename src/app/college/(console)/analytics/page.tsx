"use client";

import { useState } from "react";
import Link from "next/link";
import { ProgressBar } from "@/components/brand/badges";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { errorMessage, useCollegeAnalytics } from "@/lib/college/queries";

const DEFAULT_COURSE_SLUG = "hiv-sexual-health";

export default function CollegeAnalyticsPage() {
  const [course, setCourse] = useState(DEFAULT_COURSE_SLUG);
  const { data, error, isPending, isFetching } = useCollegeAnalytics(course);
  const loading = isPending || (isFetching && !data);
  const errorText = error
    ? errorMessage(error, "Could not load analytics")
    : null;

  const funnelMax = Math.max(1, data?.funnel[0]?.value ?? 0);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
            Analytics
          </h1>
          <p className="mt-1 text-[14px] text-body">
            {data
              ? `${data.enrolled.toLocaleString()} enrolled · ${data.course.title}`
              : "Department and module completion · no individual drill-down"}
          </p>
        </div>
        <Select
          value={course}
          onValueChange={(value) => {
            if (value == null) return;
            setCourse(value);
          }}
        >
          <SelectTrigger className="h-9 w-full sm:w-[240px]">
            <SelectValue placeholder="Programme" />
          </SelectTrigger>
          <SelectContent>
            {(data?.filters.courses?.length
              ? data.filters.courses
              : [
                  {
                    id: "default",
                    slug: DEFAULT_COURSE_SLUG,
                    title: "HIV & Sexual Health Awareness",
                  },
                ]
            ).map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </header>

      {errorText ? (
        <div className="rounded-[14px] border border-apricot/40 bg-apricot-soft p-4 text-[14px] text-apricot-fg">
          {errorText}
        </div>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-[16px] border border-border bg-card p-5 sm:p-6">
          <h2 className="text-[15px] font-semibold text-ink">Module drop-off</h2>
          <p className="mt-0.5 mb-5 text-[13px] text-subtle">
            Students remaining at each stage
            {loading ? " · Loading…" : ""}
          </p>
          <div className="flex flex-col gap-3">
            {(data?.funnel ?? []).map((step) => {
              const pct = Math.round((step.value / funnelMax) * 100);
              return (
                <div key={step.label} className="flex items-center gap-3">
                  <span
                    className={`w-24 shrink-0 text-[12.5px] ${
                      step.warn
                        ? "font-medium text-apricot-fg"
                        : "text-body"
                    }`}
                  >
                    {step.label}
                  </span>
                  <ProgressBar
                    value={pct}
                    className="flex-1"
                    barClassName={step.warn ? "bg-apricot" : undefined}
                  />
                  <span className="w-16 text-right font-mono text-[11.5px] text-subtle">
                    {step.value.toLocaleString()}
                    <span className="text-subtle/80"> · {pct}%</span>
                  </span>
                </div>
              );
            })}
            {!loading && (data?.funnel.length ?? 0) === 0 ? (
              <p className="text-[13px] text-subtle">No enrolment data yet.</p>
            ) : null}
          </div>
        </section>

        <section className="rounded-[16px] border border-border bg-card p-5 sm:p-6">
          <h2 className="text-[15px] font-semibold text-ink">By department</h2>
          <p className="mt-0.5 mb-5 text-[13px] text-subtle">
            Completion rate comparison
            {loading ? " · Loading…" : ""}
          </p>
          <div className="flex flex-col gap-4">
            {(data?.byDepartment ?? []).map((dept) => (
              <div key={dept.name}>
                <div className="mb-1.5 flex justify-between text-[13px]">
                  <span
                    className={
                      dept.warn
                        ? "font-medium text-apricot-fg"
                        : "text-body"
                    }
                  >
                    {dept.name} · {dept.enrolled}
                    {dept.warn ? (
                      <span className="ml-1.5 text-[11px] text-apricot">
                        · lowest
                      </span>
                    ) : null}
                  </span>
                  <span className="font-semibold text-deep">{dept.pct}%</span>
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

      <section className="rounded-[16px] border border-dashed border-border bg-muted/30 p-5 text-center sm:p-8">
        <p className="text-[14px] text-body">
          Cohort comparison and term-over-term trends coming in the next
          release.
        </p>
        <Link
          href="/college/reports"
          className="mt-2 inline-block text-[13px] font-medium text-verdant hover:underline"
        >
          Export programme reports →
        </Link>
      </section>
    </div>
  );
}
