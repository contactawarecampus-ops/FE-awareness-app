import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ProgressBar } from "@/components/brand/badges";
import type { DashboardResponse } from "@/lib/api/types";
import { resolveDashboardCertificate } from "@/lib/dashboard-certificate";
import { redirectToLogin } from "@/lib/server/auth-redirect";
import { backendFetch } from "@/lib/server/backend";
import { getSessionToken } from "@/lib/server/session";
import { cn } from "@/lib/utils";

/** Medical panel shown on the dashboard Content status card only. */
const MEDICAL_PANEL = [
  { name: "Dr Niveditha", initial: "N", qualification: "MD" },
  { name: "Dr Karthik M", initial: "K", qualification: "MBBS" },
] as const;

/** Reviewer of record per module number (HIV course). */
const MODULE_REVIEWERS: Record<number, string> = {
  1: "Dr Niveditha",
  2: "Dr Niveditha",
  3: "Dr Karthik M",
  4: "Dr Karthik M",
};

export default async function DashboardPage() {
  const token = await getSessionToken();
  if (!token) {
    redirectToLogin("/dashboard");
  }

  const result = await backendFetch<DashboardResponse>("/student/dashboard", {
    token: token!,
  });

  if (!result.ok) {
    if (result.status === 401) {
      redirectToLogin("/dashboard");
    }
    return (
      <div className="rounded-2xl border border-apricot/40 bg-apricot-soft p-6 text-apricot-fg">
        <h1 className="font-display text-[24px]">Couldn’t load your course</h1>
        <p className="mt-2 text-[15px]">{result.message}</p>
      </div>
    );
  }

  const { progress, resume, modules, assessment, course, college } = result.data;
  const certificate = resolveDashboardCertificate(result.data.certificate);
  const estMinutes = course.estimatedMinutes ?? 45;
  const certified = certificate.earned;
  const modulesComplete = modules.filter((m) => m.status === "complete").length;
  const hasStarted = progress.lessonsDone > 0;

  return (
    <div className="flex flex-col gap-7">
      <header className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[28px] leading-tight tracking-tight text-ink sm:text-[34px]">
            {course.title}
          </h1>
          <p className="mt-1.5 text-[13.5px] text-subtle">
            {college.name} · English · {estMinutes} min total
          </p>
        </div>
        <Link
          href="/hub"
          className="mt-3 hidden min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-deep px-5 text-[14px] font-semibold text-white sm:mt-0 sm:inline-flex sm:w-auto"
        >
          Explore more
          <ArrowRight className="size-4" />
        </Link>
      </header>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard label="Progress">
          <p className="font-display text-[28px] leading-none text-ink">
            {progress.overallPercent}%
          </p>
          <ProgressBar value={progress.overallPercent} className="mt-3" />
        </MetricCard>

        <MetricCard label="Lessons done">
          <p className="font-display text-[28px] leading-none text-ink">
            {progress.lessonsDone}{" "}
            <span className="text-[18px] text-subtle">
              / {progress.lessonsTotal}
            </span>
          </p>
          <p className="mt-2 text-[13px] font-medium text-verdant">
            {progress.lessonsDone >= progress.lessonsTotal
              ? "Complete"
              : "On track"}
          </p>
        </MetricCard>

        <MetricCard label="Modules done">
          <p className="font-display text-[28px] leading-none text-ink">
            {modulesComplete}{" "}
            <span className="text-[18px] text-subtle">/ {modules.length}</span>
          </p>
          <p className="mt-2 text-[13px] text-subtle">
            {certified
              ? "Certificate earned"
              : assessment.locked
                ? "Then final assessment"
                : "Assessment unlocked"}
          </p>
        </MetricCard>

        {certified ? (
          <Link
            href="/certificate"
            className="rounded-[16px] border border-verdant/30 bg-mint p-4 transition-colors hover:border-verdant/50 sm:p-5"
          >
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-verdant">
              Certificate
            </p>
            <p className="font-display text-[28px] leading-none text-ink">
              Earned
            </p>
            <p className="mt-2 text-[13px] font-medium text-verdant">
              Open certificates →
            </p>
          </Link>
        ) : (
          <MetricCard label="Certificate">
            <p className="font-display text-[28px] leading-none text-subtle">
              Not yet
            </p>
            <p className="mt-2 text-[13px] text-subtle">After final assessment</p>
          </MetricCard>
        )}
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {resume ? (
          <div className="flex h-full flex-col justify-between gap-4 rounded-[18px] bg-deep p-5 text-white shadow-[0_12px_32px_rgba(18,72,59,0.22)] sm:p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8FCDB8]">
                Up next
              </p>
              <p className="mt-1 text-[12.5px] text-white/70">
                Module {resume.moduleNumber} · Lesson {resume.lessonNumber}
              </p>
              <p className="mt-2 text-[17px] font-semibold leading-snug">
                {resume.title}
              </p>
            </div>
            <Link
              href="/learn"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-white px-5 text-[15px] font-semibold text-deep transition-transform hover:scale-[1.01]"
            >
              {hasStarted ? "Resume" : "Start"} · {resume.minutesRemaining} min
            </Link>
          </div>
        ) : certified ? (
          <div className="flex h-full flex-col justify-between gap-4 rounded-[18px] bg-deep p-5 text-white sm:p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8FCDB8]">
                Completed
              </p>
              <p className="mt-2 text-[17px] font-semibold leading-snug">
                You&apos;re certified
              </p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-white/75">
                Your verifiable certificate is ready to view, share, or print.
                You can retake the assessment anytime.
              </p>
              {certificate.code ? (
                <p className="mt-3 font-mono text-[12.5px] text-[#8FCDB8]">
                  {certificate.code}
                </p>
              ) : null}
            </div>
            <div className="flex flex-col gap-2.5">
              <Link
                href="/certificate"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-white px-5 text-[15px] font-semibold text-deep"
              >
                View certificates
              </Link>
              <Link
                href="/learn/assessment"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-white/35 bg-transparent px-5 text-[15px] font-semibold text-white hover:bg-white/10"
              >
                Retake assessment
              </Link>
            </div>
          </div>
        ) : !assessment.locked ? (
          <div className="flex h-full flex-col justify-between gap-4 rounded-[18px] bg-deep p-5 text-white sm:p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8FCDB8]">
                Up next
              </p>
              <p className="mt-2 text-[17px] font-semibold leading-snug">
                Final assessment
              </p>
              <ul className="mt-3 space-y-1.5 text-[13px] leading-snug text-white/75">
                <li className="flex gap-2">
                  <span
                    className="mt-[0.45em] size-1 shrink-0 rounded-full bg-[#8FCDB8]"
                    aria-hidden
                  />
                  No rush - Go at your own pace
                </li>
                <li className="flex gap-2">
                  <span
                    className="mt-[0.45em] size-1 shrink-0 rounded-full bg-[#8FCDB8]"
                    aria-hidden
                  />
                  Learn it, don&apos;t guess it
                </li>
                <li className="flex gap-2">
                  <span
                    className="mt-[0.45em] size-1 shrink-0 rounded-full bg-[#8FCDB8]"
                    aria-hidden
                  />
                  Revisit lessons anytime
                </li>
                <li className="flex gap-2">
                  <span
                    className="mt-[0.45em] size-1 shrink-0 rounded-full bg-[#8FCDB8]"
                    aria-hidden
                  />
                  80%+ = Certificate unlocked
                </li>
              </ul>
            </div>
            <Link
              href="/learn/assessment"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-white px-5 text-[15px] font-semibold text-deep"
            >
              Take assessment
            </Link>
          </div>
        ) : (
          <div className="rounded-[18px] border border-border bg-card p-5 sm:p-6">
            <p className="text-[15px] font-semibold text-ink">
              Ready when you are
            </p>
            <p className="mt-2 text-[13.5px] text-subtle">
              Open Awareness Hub to pick a program, or continue learning in your
              current course.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Link
                href="/hub"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border px-4 text-[13.5px] font-semibold text-ink sm:w-auto"
              >
                Awareness Hub
              </Link>
              <Link
                href="/learn"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-deep px-4 text-[13.5px] font-semibold text-white sm:w-auto"
              >
                Open learning
              </Link>
            </div>
          </div>
        )}

        <div className="rounded-[18px] border border-border bg-card p-5 sm:p-6">
          <h2 className="text-[15px] font-semibold text-ink">Content status</h2>

          <div className="mt-4 rounded-2xl bg-[#F3F1EC] px-3.5 py-3.5 sm:px-4">
            <p className="flex items-center gap-2 text-[12.5px] font-semibold text-ink">
              <ShieldCheck
                className="size-4 shrink-0 text-verdant"
                aria-hidden
              />
              Designed and verified by our medical panel
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {MEDICAL_PANEL.map((doc) => (
                <li
                  key={doc.name}
                  className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5"
                >
                  <span
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-mint text-[13px] font-semibold text-verdant"
                    aria-hidden
                  >
                    {doc.initial}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold leading-tight text-ink">
                      {doc.name}
                    </span>
                    {doc.qualification ? (
                      <span className="block text-[11.5px] text-subtle">
                        {doc.qualification}
                      </span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-4 flex flex-col gap-3">
            {modules.map((mod) => {
              const reviewed = mod.reviewState === "reviewed";
              const reviewer =
                MODULE_REVIEWERS[mod.number] ?? MEDICAL_PANEL[0].name;
              return (
                <li
                  key={mod.id}
                  className="flex items-center justify-between gap-3 text-[13.5px]"
                >
                  <span className="min-w-0">
                    <span className="block text-body">
                      Module {mod.number} · {mod.title}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-subtle">
                      {reviewer}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold",
                      reviewed
                        ? "bg-verdant text-white"
                        : "bg-apricot-soft text-apricot-fg",
                    )}
                  >
                    {reviewed ? "Reviewed" : "Pending review"}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-[12px] leading-relaxed text-subtle">
            Reviewer of record shown at the foot of every lesson.
          </p>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[16px] border border-border bg-card p-4 sm:p-5">
      <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-subtle">
        {label}
      </p>
      {children}
    </div>
  );
}
