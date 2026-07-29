import Link from "next/link";
import { notFound } from "next/navigation";
import { X, Check, Lock } from "lucide-react";
import { ReviewStateBadge } from "@/components/brand/badges";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { TryItSection } from "@/components/learn/try-it-section";
import { Button } from "@/components/ui/button";
import { CURRENT_LESSON, modules } from "@/lib/data";
import { cn } from "@/lib/utils";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const module = modules.find((m) =>
    m.lessons.some((l) => l.id === lessonId),
  );
  const lesson = module?.lessons.find((l) => l.id === lessonId);

  if (!module || !lesson) {
    notFound();
  }

  const lessonIndex = module.lessons.findIndex((l) => l.id === lessonId);
  const nextLesson = module.lessons[lessonIndex + 1];
  const content =
    lessonId === "m2-l3"
      ? CURRENT_LESSON
      : {
          ...CURRENT_LESSON,
          title: lesson.title,
          lessonNumber: lessonIndex + 1,
          moduleNumber: module.number,
        };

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
              {module.lessons.map((l, i) => (
                <span
                  key={l.id}
                  className={cn(
                    "h-1 flex-1 rounded-full",
                    l.status === "done" || l.id === lessonId
                      ? "bg-verdant"
                      : l.status === "current"
                        ? "bg-verdant/40"
                        : "bg-mint",
                  )}
                  title={`Lesson ${i + 1}`}
                />
              ))}
            </div>
            <span className="font-mono text-[12px] font-medium text-verdant">
              Module {content.moduleNumber} · Lesson {content.lessonNumber} of{" "}
              {content.lessonsTotal} · {content.minutes} min
            </span>
          </div>

          <ReviewStateBadge state={content.reviewState} />
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[34px]">
            {content.title}
          </h1>
        </header>

        <div className="flex flex-col gap-5">
          {content.body.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="text-[16px] leading-relaxed text-body"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="my-8 rounded-2xl border border-verdant/25 bg-mint p-5">
          <span className="text-[12px] font-semibold uppercase tracking-wide text-verdant">
            Worth remembering
          </span>
          <p className="mt-2 font-display text-[20px] leading-snug text-deep">
            {content.callout}
          </p>
        </aside>

        {lessonId === "m2-l3" && (
          <div className="mb-8">
            <TryItSection tryIt={content.tryIt} />
          </div>
        )}

        <footer className="flex flex-col gap-3 border-t border-border pt-6">
          {nextLesson && nextLesson.status !== "locked" ? (
            <Button size="lg" className="h-12 rounded-xl text-[15px]" render={<Link href="/learn/lessons/${nextLesson.id}" />} nativeButton={false}>
                Next lesson: {nextLesson.title}
              </Button>
          ) : nextLesson ? (
            <p className="text-[13.5px] text-subtle">
              Complete this lesson to unlock the next one.
            </p>
          ) : (
            <Button size="lg" className="h-12 rounded-xl text-[15px]" render={<Link href="/learn/quiz/${module.id}" />} nativeButton={false}>Take module quiz</Button>
          )}
          <Button variant="ghost" className="h-11" render={<Link href="/learn" />} nativeButton={false}>Back to dashboard</Button>
        </footer>
      </article>

      <aside className="hidden w-56 shrink-0 lg:block">
        <div className="sticky top-6 flex flex-col gap-3">
          <span className="text-[12px] font-semibold uppercase tracking-wide text-subtle">
            Module {module.number}
          </span>
          <span className="text-[15px] font-semibold text-ink">{module.title}</span>
          <nav className="mt-2 flex flex-col gap-1">
            {module.lessons.map((l, i) => {
              const isCurrent = l.id === lessonId;
              const isDone = l.status === "done";
              const isLocked = l.status === "locked";

              return (
                <Link
                  key={l.id}
                  href={isLocked ? "#" : `/learn/lessons/${l.id}`}
                  aria-disabled={isLocked}
                  className={cn(
                    "flex min-h-11 items-center gap-2.5 rounded-[10px] px-3 py-2 text-[13px]",
                    isCurrent && "bg-mint font-medium text-deep",
                    !isCurrent && !isLocked && "text-body hover:bg-muted",
                    isLocked && "pointer-events-none text-subtle/60",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold",
                      isDone && "bg-verdant text-white",
                      isCurrent && !isDone && "bg-verdant/20 text-verdant",
                      isLocked && "bg-muted text-subtle",
                    )}
                  >
                    {isDone ? (
                      <Check className="size-3" strokeWidth={3} />
                    ) : isLocked ? (
                      <Lock className="size-2.5" />
                    ) : (
                      i + 1
                    )}
                  </span>
                  <span className="line-clamp-2 leading-snug">{l.title}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </div>
  );
}
