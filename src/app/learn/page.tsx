import Link from "next/link";
import { Check, Circle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DashboardResponse } from "@/lib/api/types";
import { redirectToLogin } from "@/lib/server/auth-redirect";
import { backendFetch } from "@/lib/server/backend";
import { getSessionToken } from "@/lib/server/session";
import { cn } from "@/lib/utils";

export default async function LearnPage() {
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
        <h1 className="font-display text-[24px]">Couldn’t load lessons</h1>
        <p className="mt-2 text-[15px]">{result.message}</p>
      </div>
    );
  }

  const { resume, modules, assessment, course, college } = result.data;

  return (
    <div className="flex flex-col gap-7">
      <header className="flex flex-col gap-1.5">
        <p className="text-[12.5px] font-medium text-subtle">
          <Link href="/dashboard" className="hover:text-ink">
            Dashboard
          </Link>
          {" · "}
          <Link href="/hub" className="hover:text-ink">
            Awareness Hub
          </Link>
          {" · Learning"}
        </p>
        <h1 className="font-display text-[28px] leading-tight tracking-tight text-ink sm:text-[34px]">
          {course.title}
        </h1>
        <p className="text-[13.5px] text-subtle">
          {college.name} · Complete each lesson in order, then the final
          assessment
        </p>
      </header>

      {resume ? (
        <div className="flex flex-col gap-4 rounded-[18px] bg-deep p-5 text-white shadow-[0_12px_32px_rgba(18,72,59,0.22)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8FCDB8]">
              Continue here
            </p>
            <p className="mt-1 text-[12.5px] text-white/70">
              Module {resume.moduleNumber} · Lesson {resume.lessonNumber} of{" "}
              {resume.lessonsTotal}
            </p>
            <p className="mt-2 text-[17px] font-semibold leading-snug">
              {resume.title}
            </p>
          </div>
          <Link
            href={`/learn/lessons/${resume.lessonId}`}
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-white px-5 text-[15px] font-semibold text-deep"
          >
            Open lesson · {resume.minutesRemaining} min
          </Link>
        </div>
      ) : null}

      <section className="flex flex-col gap-4">
        <h2 className="text-[13px] font-semibold uppercase tracking-wide text-subtle">
          Lessons
        </h2>
        {modules.map((mod) => (
          <ModuleLessonsCard key={mod.id} mod={mod} />
        ))}
      </section>

      <div
        className={cn(
          "flex flex-col gap-3 rounded-2xl border p-4",
          assessment.locked
            ? "border-apricot/40 bg-apricot-soft"
            : "border-verdant/30 bg-mint",
        )}
      >
        <div className="flex gap-3">
          <Lock
            className={cn(
              "mt-0.5 size-5 shrink-0",
              assessment.locked ? "text-apricot" : "text-verdant",
            )}
          />
          <div className="min-w-0 flex-1">
            <span
              className={cn(
                "block text-sm font-semibold",
                assessment.locked ? "text-apricot-fg" : "text-deep",
              )}
            >
              {assessment.message}
            </span>
            <p
              className={cn(
                "mt-1 text-[13.5px] leading-relaxed",
                assessment.locked ? "text-apricot-fg/90" : "text-deep/80",
              )}
            >
              {assessment.detail}
            </p>
          </div>
        </div>
        {!assessment.locked ? (
          <Button
            size="lg"
            className="h-12 w-full rounded-xl text-[15px]"
            render={<Link href="/learn/assessment" />}
            nativeButton={false}
          >
            Take final assessment
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function ModuleLessonsCard({
  mod,
}: {
  mod: DashboardResponse["modules"][number];
}) {
  const isLocked = mod.status === "locked";

  return (
    <section
      className={cn(
        "rounded-[18px] border border-border bg-card p-5 sm:p-6",
        isLocked && "opacity-75",
      )}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-medium text-verdant">
            Module {mod.number}
          </p>
          <h3 className="mt-0.5 text-[16px] font-semibold text-ink">
            {mod.title}
          </h3>
        </div>
        <span className="shrink-0 text-[13px] font-medium text-subtle">
          {mod.lessonsDone} / {mod.lessonsTotal}
        </span>
      </div>

      <ul className="flex flex-col">
        {mod.lessons.map((lesson, index) => {
          const locked = lesson.status === "locked" || isLocked;
          const current = lesson.status === "current";
          const href =
            locked || !lesson.id ? undefined : `/learn/lessons/${lesson.id}`;

          const row = (
            <div
              className={cn(
                "flex items-center gap-3 px-3 py-3",
                current &&
                  "rounded-xl border-l-[3px] border-l-verdant bg-mint/40",
              )}
            >
              <LessonStatusIcon status={locked ? "locked" : lesson.status} />
              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-[14.5px] font-medium leading-snug",
                    locked ? "text-subtle" : "text-ink",
                  )}
                >
                  Lesson {index + 1}. {lesson.title}
                </p>
                <p className="mt-0.5 text-[12.5px] text-subtle">
                  {current
                    ? `Up next · ${lesson.minutes} min`
                    : lesson.status === "done"
                      ? `${capitalize(lesson.kind)} · ${lesson.minutes} min · Done`
                      : locked
                        ? `Locked · ${lesson.minutes} min`
                        : `${capitalize(lesson.kind)} · ${lesson.minutes} min`}
                </p>
              </div>
              {current ? (
                <span className="text-[13.5px] font-semibold text-verdant">
                  Open
                </span>
              ) : null}
            </div>
          );

          return (
            <li key={lesson.id || `${mod.id}-${index}`}>
              {href ? (
                <Link
                  href={href}
                  className="block rounded-xl transition-colors hover:bg-muted/60"
                >
                  {row}
                </Link>
              ) : (
                row
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function LessonStatusIcon({ status }: { status: string }) {
  if (status === "done") {
    return (
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mint">
        <Check className="size-3.5 text-verdant" />
      </span>
    );
  }
  if (status === "current") {
    return (
      <span className="grid size-7 shrink-0 place-items-center">
        <Circle className="size-5 stroke-[1.75] text-verdant" />
      </span>
    );
  }
  if (status === "locked") {
    return (
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-muted">
        <Lock className="size-3.5 text-subtle" />
      </span>
    );
  }
  return (
    <span className="grid size-7 shrink-0 place-items-center">
      <Circle className="size-5 stroke-[1.75] text-[#C5CCD3]" />
    </span>
  );
}

function capitalize(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}
