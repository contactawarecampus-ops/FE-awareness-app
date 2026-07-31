import Link from "next/link";
import { notFound } from "next/navigation";
import { X, Check, Lock } from "lucide-react";
import { ReviewStateBadge } from "@/components/brand/badges";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { CompleteLessonButton } from "@/components/learn/complete-lesson-button";
import { TryItSection } from "@/components/learn/try-it-section";
import { Button } from "@/components/ui/button";
import type { LessonResponse } from "@/lib/api/types";
import { SLUG_PATTERN } from "@/lib/security/constants";
import { redirectToLogin } from "@/lib/server/auth-redirect";
import { backendFetch } from "@/lib/server/backend";
import { getSessionToken } from "@/lib/server/session";
import { cn } from "@/lib/utils";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  if (!SLUG_PATTERN.test(lessonId)) {
    notFound();
  }

  const token = await getSessionToken();
  if (!token) {
    redirectToLogin(`/learn/lessons/${lessonId}`);
  }

  const result = await backendFetch<LessonResponse>(
    `/student/lessons/${encodeURIComponent(lessonId)}`,
    { token: token! },
  );

  if (!result.ok) {
    if (result.status === 404) notFound();
    if (result.status === 401 || result.status === 403) {
      redirectToLogin(`/learn/lessons/${lessonId}`);
    }
    return (
      <div className="rounded-2xl border border-apricot/40 bg-apricot-soft p-6 text-apricot-fg">
        {result.message}
      </div>
    );
  }

  const { lesson, module, nextLesson, quizAvailable } = result.data;

  return (
    <div className="flex gap-8 lg:gap-10">
      <article className="min-w-0 flex-1">
        <header className="mb-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/learn"
              className="grid size-11 place-items-center rounded-full border border-border bg-card text-subtle transition-colors hover:text-ink"
              aria-label="Close lesson"
            >
              <X className="size-5" />
            </Link>
            <PrivacyChip label="Private" compact />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1">
              {module.lessons.map((l) => (
                <span
                  key={l.id}
                  className={cn(
                    "h-1 flex-1 rounded-full",
                    l.status === "done" || l.id === lesson.id
                      ? "bg-verdant"
                      : l.status === "current"
                        ? "bg-verdant/40"
                        : "bg-mint",
                  )}
                />
              ))}
            </div>
            <span className="font-mono text-[12px] font-medium text-verdant">
              Module {module.number} · Lesson {module.lessonNumber} of{" "}
              {module.lessonsTotal} · {lesson.minutes} min
            </span>
          </div>

          <ReviewStateBadge
            state={module.reviewState as "reviewed" | "pending"}
          />
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[34px]">
            {lesson.title}
          </h1>
        </header>

        <div className="flex flex-col gap-5 text-[15px] leading-relaxed text-body">
          {lesson.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        {lesson.callout ? (
          <aside className="mt-8 rounded-2xl border border-verdant/25 bg-mint p-5">
            <h2 className="mb-2 text-[14px] font-semibold text-deep">
              {lesson.callout.title}
            </h2>
            <p className="text-[14px] leading-relaxed text-deep/80">
              {lesson.callout.body}
            </p>
          </aside>
        ) : null}

        {lesson.tryIt ? (
          <div className="mt-8">
            <TryItSection
              prompt={lesson.tryIt.prompt}
              options={lesson.tryIt.options}
            />
          </div>
        ) : null}

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <CompleteLessonButton
            lessonSlug={lesson.id}
            quizAvailable={quizAvailable}
            moduleId={module.id}
            nextLessonId={nextLesson?.id ?? null}
          />
          {quizAvailable ? (
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-xl text-[15px]"
              render={<Link href={`/learn/quiz/${module.id}`} />}
              nativeButton={false}
            >
              Take module quiz
            </Button>
          ) : null}
        </div>
      </article>

      <aside className="hidden w-56 shrink-0 lg:block">
        <h2 className="mb-3 text-[12px] font-semibold uppercase tracking-wide text-subtle">
          In this module
        </h2>
        <ul className="flex flex-col gap-1">
          {module.lessons.map((l, i) => (
            <li key={l.id}>
              <Link
                href={
                  l.status === "locked"
                    ? "#"
                    : `/learn/lessons/${l.id}`
                }
                aria-disabled={l.status === "locked"}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2 py-2 text-[13px]",
                  l.id === lesson.id
                    ? "bg-mint font-semibold text-deep"
                    : l.status === "locked"
                      ? "pointer-events-none text-subtle"
                      : "text-body hover:bg-muted",
                )}
              >
                <span className="grid size-5 place-items-center">
                  {l.status === "done" ? (
                    <Check className="size-3.5 text-verdant" />
                  ) : l.status === "locked" ? (
                    <Lock className="size-3 text-subtle" />
                  ) : (
                    <span className="text-[11px] text-subtle">{i + 1}</span>
                  )}
                </span>
                <span className="line-clamp-2">{l.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
