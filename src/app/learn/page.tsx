import Link from "next/link";
import {
  ArrowRight,
  Check,
  Lock,
  Play,
} from "lucide-react";
import {
  ProgressBar,
  ProgressRing,
  ReviewStateBadge,
} from "@/components/brand/badges";
import { Button } from "@/components/ui/button";
import type { DashboardResponse } from "@/lib/api/types";
import { redirectToLogin } from "@/lib/server/auth-redirect";
import { backendFetch } from "@/lib/server/backend";
import { getSessionToken } from "@/lib/server/session";
import { cn } from "@/lib/utils";

export default async function LearnDashboardPage() {
  const token = await getSessionToken();
  if (!token) {
    redirectToLogin("/learn");
  }

  const result = await backendFetch<DashboardResponse>("/student/dashboard", {
    token: token!,
  });

  if (!result.ok) {
    if (result.status === 401) {
      redirectToLogin("/learn");
    }
    return (
      <div className="rounded-2xl border border-apricot/40 bg-apricot-soft p-6 text-apricot-fg">
        <h1 className="font-display text-[24px]">Couldn’t load your course</h1>
        <p className="mt-2 text-[15px]">{result.message}</p>
      </div>
    );
  }

  const data = result.data;
  const { progress, resume, modules, assessment, course, college } = data;

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        <header className="flex flex-col gap-1">
          <p className="text-[13px] text-subtle">{college.name}</p>
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[34px]">
            {course.title}
          </h1>
        </header>

        {resume ? (
          <Link
            href={`/learn/lessons/${resume.lessonId}`}
            className="group flex flex-col gap-4 rounded-[20px] bg-deep p-5 text-white shadow-[0_12px_32px_rgba(18,72,59,0.28)] sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] font-medium text-[#8FCDB8]">
                  Module {resume.moduleNumber} · Lesson {resume.lessonNumber}
                </span>
                <span className="text-[18px] font-semibold leading-snug">
                  {resume.title}
                </span>
              </div>
              <ProgressRing
                value={resume.progressPercent}
                size={48}
                stroke={4}
                label={`${resume.progressPercent}%`}
                className="shrink-0 [&_circle:first-child]:stroke-white/15 [&_circle:last-child]:stroke-[#8FCDB8] [&_span]:text-white"
              />
            </div>
            <div className="flex items-center gap-2 text-[13px] text-white/70">
              <Play className="size-4" />
              <span>{resume.minutesRemaining} min left in this lesson</span>
            </div>
            <span className="inline-flex min-h-12 w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-[15px] font-semibold text-deep transition-transform group-hover:scale-[1.02]">
              Resume
              <ArrowRight className="size-4" />
            </span>
          </Link>
        ) : null}

        <section className="flex flex-col gap-3">
          <h2 className="text-[13px] font-semibold uppercase tracking-wide text-subtle">
            Modules
          </h2>
          <div className="flex flex-col gap-3">
            {modules.map((mod) => (
              <ModuleCard key={mod.id} mod={mod} />
            ))}
          </div>
        </section>

        <div
          className={cn(
            "flex gap-3 rounded-2xl border p-4",
            assessment.locked
              ? "border-apricot/40 bg-apricot-soft"
              : "border-verdant/30 bg-mint",
          )}
        >
          <Lock
            className={cn(
              "mt-0.5 size-5 shrink-0",
              assessment.locked ? "text-apricot" : "text-verdant",
            )}
          />
          <div className="flex flex-col gap-1">
            <span
              className={cn(
                "text-sm font-semibold",
                assessment.locked ? "text-apricot-fg" : "text-deep",
              )}
            >
              {assessment.message}
            </span>
            <p
              className={cn(
                "text-[13.5px] leading-relaxed",
                assessment.locked
                  ? "text-apricot-fg/90"
                  : "text-deep/80",
              )}
            >
              {assessment.detail}
            </p>
            {!assessment.locked ? (
              <Link
                href="/learn/assessment"
                className="mt-2 text-[14px] font-semibold text-verdant hover:underline"
              >
                Take final assessment
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <aside className="hidden w-64 shrink-0 flex-col gap-5 lg:flex">
        <div className="rounded-[18px] border border-border bg-card p-5">
          <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-wide text-subtle">
            Your progress
          </h2>
          <div className="flex items-center gap-4">
            <ProgressRing
              value={progress.overallPercent}
              size={64}
              stroke={5}
            />
            <div className="flex flex-col gap-0.5">
              <span className="font-display text-[26px] leading-none text-ink">
                {progress.overallPercent}%
              </span>
              <span className="text-[13px] text-subtle">
                {progress.lessonsDone} / {progress.lessonsTotal} lessons
              </span>
            </div>
          </div>
          <ProgressBar value={progress.overallPercent} className="mt-4" />
        </div>

        <div className="rounded-[18px] border border-border bg-card p-5">
          <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-subtle">
            Awareness Hub
          </h2>
          <ul className="flex flex-col gap-2.5 text-[13.5px] text-body">
            <li className="flex justify-between">
              <span>Modules</span>
              <span className="font-medium text-ink">{modules.length}</span>
            </li>
            <li className="flex justify-between">
              <span>Lessons</span>
              <span className="font-medium text-ink">
                {progress.lessonsTotal}
              </span>
            </li>
            <li className="flex justify-between">
              <span>Est. time</span>
              <span className="font-medium text-ink">
                ~{course.estimatedMinutes ?? 50} min
              </span>
            </li>
            <li className="flex justify-between">
              <span>Certificate</span>
              <span className="font-medium text-verdant">
                {course.certificateOnPass ? "On pass" : "—"}
              </span>
            </li>
          </ul>
        </div>

        {!assessment.locked ? (
          <Button
            variant="outline"
            className="h-11 rounded-xl"
            render={<Link href="/learn/assessment" />}
            nativeButton={false}
          >
            Open assessment
          </Button>
        ) : null}
      </aside>
    </div>
  );
}

function ModuleCard({
  mod,
}: {
  mod: DashboardResponse["modules"][number];
}) {
  const isLocked = mod.status === "locked";
  const isComplete = mod.status === "complete";
  const currentLesson =
    mod.lessons.find((l) => l.status === "current") ??
    mod.lessons.find((l) => l.status !== "locked") ??
    mod.lessons[0];

  const href = isLocked
    ? undefined
    : isComplete
      ? `/learn/quiz/${mod.id}`
      : currentLesson
        ? `/learn/lessons/${currentLesson.id}`
        : undefined;

  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] font-medium text-verdant">
            Module {mod.number}
          </span>
          <span className="text-[16px] font-semibold leading-snug text-ink">
            {mod.title}
          </span>
        </div>
        <ModuleStatusIcon status={mod.status} />
      </div>
      <p className="text-[13.5px] leading-relaxed text-subtle">
        {mod.description}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <ReviewStateBadge
          state={mod.reviewState}
          className="min-h-0 px-2.5 py-1.5 text-[11px]"
        />
        <span className="text-xs text-[#8A939C]">
          {mod.lessonsDone}/{mod.lessonsTotal} lessons
          {mod.quizScore ? ` · Quiz ${mod.quizScore}` : ""}
        </span>
      </div>
      {!isLocked && mod.status === "in_progress" && mod.lessonsTotal > 0 ? (
        <ProgressBar
          value={(mod.lessonsDone / mod.lessonsTotal) * 100}
          className="mt-1"
        />
      ) : null}
    </>
  );

  if (isLocked || !href) {
    return (
      <div className="flex flex-col gap-3 rounded-[18px] border border-border bg-muted/50 p-5 opacity-75">
        {inner}
      </div>
    );
  }

  return (
    <Link
      href={href}
      className="flex flex-col gap-3 rounded-[18px] border border-border bg-card p-5 transition-colors hover:border-verdant/30 hover:shadow-sm"
    >
      {inner}
    </Link>
  );
}

function ModuleStatusIcon({
  status,
}: {
  status: "complete" | "in_progress" | "locked";
}) {
  if (status === "complete") {
    return (
      <span className="grid size-8 place-items-center rounded-full bg-mint">
        <Check className="size-4 text-verdant" />
      </span>
    );
  }
  if (status === "locked") {
    return (
      <span className="grid size-8 place-items-center rounded-full bg-muted">
        <Lock className="size-3.5 text-subtle" />
      </span>
    );
  }
  return (
    <span className="grid size-8 place-items-center rounded-full bg-mint">
      <Play className="size-3.5 fill-verdant text-verdant" />
    </span>
  );
}
