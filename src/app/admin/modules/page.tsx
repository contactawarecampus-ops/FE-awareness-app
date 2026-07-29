import Link from "next/link";
import { ProgressBar, ReviewStateBadge } from "@/components/brand/badges";
import { modules } from "@/lib/data";

export default function AdminModulesPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[28px] text-ink sm:text-[32px]">Modules</h1>
          <p className="mt-1 text-[14px] text-body">
            {modules.length} modules in the Student Sexual Health course
          </p>
        </div>
        <Link
          href="/admin"
          className="text-[13px] font-medium text-verdant hover:underline"
        >
          ← Course overview
        </Link>
      </header>

      <div className="flex flex-col gap-4">
        {modules.map((mod) => (
          <article
            key={mod.id}
            className="rounded-[16px] border border-border bg-card p-5 sm:p-6"
          >
            <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] font-medium text-verdant">
                  0{mod.number}
                </span>
                <h2 className="text-[17px] font-semibold text-ink">{mod.title}</h2>
                <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-subtle">
                  {mod.description}
                </p>
              </div>
              <ReviewStateBadge state={mod.reviewState} />
            </div>
            <div className="mb-3 flex flex-wrap gap-4 text-[12.5px] text-body">
              <span>{mod.lessonsTotal} lessons</span>
              <span>{mod.minutes} min total</span>
              <span className="capitalize">{mod.status.replace("_", " ")}</span>
              {mod.quizScore && (
                <span className="font-mono text-verdant">Quiz: {mod.quizScore}</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <ProgressBar
                value={(mod.lessonsDone / mod.lessonsTotal) * 100}
                className="flex-1"
              />
              <span className="shrink-0 font-mono text-[11px] text-subtle">
                {mod.lessonsDone}/{mod.lessonsTotal}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
