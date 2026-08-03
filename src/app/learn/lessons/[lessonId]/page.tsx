import Link from "next/link";
import { notFound } from "next/navigation";
import { X, Check, Lock } from "lucide-react";
import { ReviewStateBadge } from "@/components/brand/badges";
import { LessonNavActions } from "@/components/learn/lesson-nav-actions";
import { LockedContentNotice } from "@/components/learn/locked-content-notice";
import { TryItSection } from "@/components/learn/try-it-section";
import type { LessonResponse } from "@/lib/api/types";
import { classifyHttpAccess } from "@/lib/security/access-policy";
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
    const kind = classifyHttpAccess(result.status);
    if (kind === "not_found") notFound();
    if (kind === "unauthorized") {
      redirectToLogin(`/learn/lessons/${lessonId}`);
    }
    // Forbidden = locked lesson — keep session, explain next steps
    if (kind === "forbidden") {
      return (
        <LockedContentNotice
          title="This lesson is locked"
          message={
            result.message ||
            "Finish the earlier lessons in order to unlock this one. Your progress is saved."
          }
        />
      );
    }
    return (
      <div className="rounded-2xl border border-apricot/40 bg-apricot-soft p-6 text-apricot-fg">
        {result.message}
      </div>
    );
  }

  const { lesson, module, nextLesson } = result.data;
  const currentIndex = Math.max(0, module.lessonNumber - 1);
  const previousLesson =
    module.lessonNumber > 1
      ? module.lessons[module.lessonNumber - 2]
      : null;

  return (
    <div className="flex gap-8 lg:gap-10">
      <article className="min-w-0 flex-1">
        <header className="mb-6 flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1">
              <div
                className="flex items-center gap-1.5"
                role="progressbar"
                aria-valuenow={module.lessonNumber}
                aria-valuemin={1}
                aria-valuemax={module.lessonsTotal}
                aria-label={`Module ${module.number}, lesson ${module.lessonNumber} of ${module.lessonsTotal}`}
              >
                {Array.from({ length: module.lessonsTotal }, (_, i) => (
                  <span
                    key={module.lessons[i]?.id ?? i}
                    className={cn(
                      "h-1.5 flex-1 rounded-full",
                      i <= currentIndex ? "bg-deep" : "bg-[#E6E1D8]",
                    )}
                  />
                ))}
              </div>
              <p className="text-[13px] text-subtle">
                Module {module.number} · Lesson {module.lessonNumber} of{" "}
                {module.lessonsTotal}
              </p>
            </div>
            <Link
              href="/learn"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-privacy-soft text-privacy-fg transition-colors hover:bg-privacy/20"
              aria-label="Close lesson"
            >
              <X className="size-5" />
            </Link>
          </div>

          <span className="text-[12.5px] text-subtle">{lesson.minutes} min</span>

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
          <aside className="mt-8 rounded-[18px] border border-verdant/20 bg-mint px-5 py-4 sm:px-6 sm:py-5">
            <h2 className="mb-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-deep">
              {lesson.callout.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-deep">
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

        <LessonNavActions
          lessonSlug={lesson.id}
          moduleComplete={!nextLesson}
          nextLessonId={nextLesson?.id ?? null}
          previousLessonId={
            previousLesson && previousLesson.status !== "locked"
              ? previousLesson.id
              : null
          }
        />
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
                  l.status === "locked" ? "#" : `/learn/lessons/${l.id}`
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
