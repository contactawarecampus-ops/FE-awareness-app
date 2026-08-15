import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sample outcome report",
  description:
    "See what your IQAC receives from AwareCampus — completion rates, department breakdowns, and NAAC-ready evidence. Mobile-readable sample.",
};

const stats = [
  { label: "Students invited", value: "1,148", hint: "Across 12 departments" },
  { label: "Students started", value: "967", hint: "84% of those invited" },
  { label: "Students completed", value: "701", hint: "61% of those invited" },
  { label: "Certificates issued", value: "701", hint: "Individually verifiable" },
  { label: "Departments participated", value: "12", hint: "Of 12 invited" },
  {
    label: "Avg learning hours",
    value: "0.8",
    hint: "Per completing student (45 min course)",
  },
];

const funnel = [
  { label: "Students started", pct: 84, count: "967" },
  { label: "Module 1 — Understanding HIV", pct: 79, count: "912" },
  { label: "Module 2 — Sexual health & STIs", pct: 74, count: "848" },
  { label: "Module 3 — Consent & relationships", pct: 69, count: "789" },
  { label: "Module 4 — Myths, stigma & support", pct: 64, count: "736" },
  { label: "Final assessment", pct: 62, count: "714" },
  { label: "Certificate issued", pct: 61, count: "701", accent: true },
];

const departments = [
  { name: "B.Sc Nursing", completion: 78, avgScore: "91%" },
  { name: "B.Com", completion: 64, avgScore: "86%" },
  { name: "BBA", completion: 61, avgScore: "84%" },
  { name: "BA Psychology", completion: 72, avgScore: "89%" },
  { name: "BCA", completion: 58, avgScore: "83%" },
  { name: "B.Sc Biotechnology", completion: 70, avgScore: "88%" },
];

const recommendations = [
  "Focus reminders on BCA and BBA — the largest drop-offs before Module 1.",
  "Schedule a mid-cohort check-in with department coordinators where completion is below 65%.",
  "Use the certificate verification page in your NAAC evidence file as proof of auditability.",
];

export default function SampleReportPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="flex flex-col gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-verdant">
          Sample outcome report
        </span>
        <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[36px]">
          This is what your IQAC receives.
        </h1>
        <p className="text-base leading-relaxed text-body">
          Illustrative report for a Karnataka college pilot. Live reports use
          your institution&apos;s real aggregates — never individual answers or
          anonymous questions.
        </p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button
            className="min-h-12 w-full rounded-xl sm:w-auto"
            render={<Link href="/contact" />}
            nativeButton={false}
          >
            Request a free pilot
          </Button>
          <Button
            variant="outline"
            className="min-h-12 w-full rounded-xl sm:w-auto"
            render={
              <a
                href="/assets/awarecampus-sample-report.pdf"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            nativeButton={false}
          >
            Download as PDF
          </Button>
        </div>
      </div>

      {/* Header */}
      <section className="mt-10 rounded-[18px] border border-border bg-card p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle">
          Institution
        </p>
        <h2 className="mt-1 text-xl font-semibold text-ink">Sample College</h2>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-subtle">Academic year</dt>
            <dd className="font-medium text-ink">2025–26</dd>
          </div>
          <div>
            <dt className="text-subtle">Programme</dt>
            <dd className="font-medium text-ink">Student Health &amp; Wellbeing</dd>
          </div>
          <div>
            <dt className="text-subtle">Course</dt>
            <dd className="font-medium text-ink">HIV &amp; Sexual Health</dd>
          </div>
          <div>
            <dt className="text-subtle">Report ID</dt>
            <dd className="font-medium text-ink">AC-2026-KA-0417</dd>
          </div>
        </dl>
      </section>

      {/* Executive summary */}
      <section className="mt-6 rounded-[18px] border border-border bg-deep p-6 text-white">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
          Executive summary
        </p>
        <p className="mt-3 font-display text-[56px] leading-none tracking-tight">
          61%
        </p>
        <p className="mt-2 text-base text-white/75">
          of invited students completed the programme and received a verifiable
          certificate.
        </p>
      </section>

      {/* Stats */}
      <section className="mt-6">
        <h2 className="text-lg font-semibold text-ink">Institution overview</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-[14px] border border-border bg-card p-4"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-subtle">
                {s.label}
              </p>
              <p className="mt-1 text-2xl font-bold text-ink">{s.value}</p>
              <p className="mt-1 text-xs text-subtle">{s.hint}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Funnel */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-ink">Learning journey</h2>
        <ul className="mt-4 space-y-3">
          {funnel.map((step) => (
            <li key={step.label}>
              <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                <span className="min-w-0 font-medium text-ink">{step.label}</span>
                <span
                  className={`shrink-0 tabular-nums ${step.accent ? "font-semibold text-verdant" : "text-subtle"}`}
                >
                  {step.count} · {step.pct}%
                </span>
              </div>
              <div className="h-3 w-full rounded-sm bg-border/60">
                <div
                  className={`h-full rounded-sm ${step.accent ? "bg-verdant" : "bg-deep"}`}
                  style={{ width: `${step.pct}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Departments as cards */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-ink">Department performance</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {departments.map((d) => (
            <article
              key={d.name}
              className="rounded-[14px] border border-border bg-card p-4"
            >
              <h3 className="text-base font-semibold text-ink">{d.name}</h3>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <dt className="text-subtle">Completion</dt>
                  <dd className="font-semibold text-ink">{d.completion}%</dd>
                </div>
                <div>
                  <dt className="text-subtle">Avg score</dt>
                  <dd className="font-semibold text-ink">{d.avgScore}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* Recommendations */}
      <section className="mt-8 rounded-[18px] border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-ink">Recommendations</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-relaxed text-body">
          {recommendations.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </section>

      {/* Compliance */}
      <section className="mt-6 rounded-[18px] border border-border bg-mint/50 p-5">
        <h2 className="text-lg font-semibold text-ink">
          Compliance &amp; submission suitability
        </h2>
        <ul className="mt-3 space-y-2 text-base text-body">
          <li>
            <span className="font-semibold text-ink">NAAC 5.1</span> — capacity
            building (health and hygiene)
          </li>
          <li>
            <span className="font-semibold text-ink">NAAC 7.1.1</span> — gender
            sensitisation
          </li>
          <li>
            <span className="font-semibold text-ink">NAAC 7.1.11</span> —
            commemorative days (e.g. World AIDS Day)
          </li>
          <li>
            <span className="font-semibold text-ink">IQAC / CSR</span> — aggregate
            outcome evidence for institutional reports
          </li>
        </ul>
      </section>

      {/* Privacy */}
      <section className="mt-6 rounded-[18px] border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-ink">Privacy statement</h2>
        <p className="mt-2 text-base leading-relaxed text-body">
          This report contains aggregate participation and learning metrics only.
          Individual quiz answers and anonymous student questions are never
          included — enforced by the data model. Verify certificates at{" "}
          <Link href="/verify" className="font-medium text-verdant hover:underline">
            awarecampus.com/verify
          </Link>
          .
        </p>
      </section>

      <div className="mt-10 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row">
        <Button
          className="min-h-12 w-full rounded-xl sm:w-auto"
          render={<Link href="/contact" />}
          nativeButton={false}
        >
          Request a free pilot
        </Button>
        <Button
          variant="outline"
          className="min-h-12 w-full rounded-xl sm:w-auto"
          render={
            <a
              href="/assets/awarecampus-sample-report.pdf"
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          nativeButton={false}
        >
          Download as PDF
        </Button>
      </div>
    </div>
  );
}
