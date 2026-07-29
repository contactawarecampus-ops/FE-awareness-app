import { modules } from "@/lib/data";

const ALL_LESSONS = modules.flatMap((mod) =>
  mod.lessons.map((lesson) => ({
    ...lesson,
    moduleNumber: mod.number,
    moduleTitle: mod.title,
    reviewState: mod.reviewState,
  })),
);

const KIND_LABELS: Record<string, string> = {
  read: "Read",
  "read+scenario": "Read + scenario",
  "myth-sort": "Myth sort",
  scenario: "Scenario",
};

export default function AdminLessonsPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <header>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">Lessons</h1>
        <p className="mt-1 text-[14px] text-body">
          {ALL_LESSONS.length} lessons across {modules.length} modules
        </p>
      </header>

      <div className="overflow-hidden rounded-[14px] border border-border bg-card">
        <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-x-4 border-b border-border bg-muted/40 px-4 py-2.5 text-[11px] font-medium uppercase tracking-wider text-subtle">
          <span>Mod</span>
          <span>Title</span>
          <span className="hidden sm:block">Type</span>
          <span>Min</span>
          <span>Review</span>
        </div>
        {ALL_LESSONS.map((lesson) => (
          <div
            key={lesson.id}
            className="grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-x-4 border-b border-border px-4 py-3.5 last:border-0 hover:bg-muted/20"
          >
            <span className="font-mono text-[11px] text-verdant">
              M{lesson.moduleNumber}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13.5px] font-medium text-ink">
                {lesson.title}
              </p>
              <p className="truncate text-[11.5px] text-subtle sm:hidden">
                {KIND_LABELS[lesson.kind]}
              </p>
            </div>
            <span className="hidden text-[12px] text-body sm:block">
              {KIND_LABELS[lesson.kind]}
            </span>
            <span className="font-mono text-[12px] text-subtle">{lesson.minutes}m</span>
            <span
              className={
                lesson.reviewState === "reviewed"
                  ? "text-[11px] font-medium text-deep"
                  : "text-[11px] font-medium text-apricot-fg"
              }
            >
              {lesson.reviewState === "reviewed" ? "Reviewed" : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
