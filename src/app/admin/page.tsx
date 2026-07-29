import { AlertCircle, Eye, Lock, UserPlus } from "lucide-react";
import { ReviewStateBadge } from "@/components/brand/badges";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COURSE_TITLE, modules } from "@/lib/data";

export default function AdminCoursesPage() {
  const pendingCount = modules.filter((m) => m.reviewState === "pending").length;
  const totalQuestions = 40;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.13em] text-subtle">
            Course management
          </p>
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[32px]">
            {COURSE_TITLE}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="h-6 rounded-full border-apricot/40 bg-apricot-soft px-3 text-apricot-fg"
            >
              Draft · not public
            </Badge>
            <span className="text-[13px] text-subtle">4 modules · 16 lessons · 50 min</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="h-9 rounded-[10px] bg-card px-4" disabled>
            <Eye data-icon="inline-start" />
            Preview
          </Button>
          <Button className="h-9 rounded-[10px] px-4" disabled>
            <Lock data-icon="inline-start" />
            Publish blocked
          </Button>
        </div>
      </header>

      <section className="rounded-[16px] border border-border bg-card p-5 sm:p-6">
        <h2 className="mb-4 text-[15px] font-semibold text-ink">Modules</h2>
        <div className="flex flex-col gap-3">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="flex flex-col gap-3 rounded-[12px] border border-border bg-canvas p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] text-verdant">
                    Module {mod.number}
                  </span>
                  <span className="text-[14px] font-semibold text-ink">{mod.title}</span>
                </div>
                <p className="mt-0.5 text-[12.5px] text-subtle">
                  {mod.lessonsTotal} lessons · {mod.minutes} min ·{" "}
                  {mod.lessonsDone}/{mod.lessonsTotal} sample progress
                </p>
              </div>
              <ReviewStateBadge state={mod.reviewState} className="shrink-0 text-[11.5px] px-3 py-1.5" />
            </div>
          ))}
        </div>
        {pendingCount > 0 && (
          <p className="mt-4 flex items-center gap-2 text-[12.5px] text-apricot-fg">
            <AlertCircle className="size-3.5" />
            {pendingCount} module{pendingCount > 1 ? "s" : ""} pending clinical review
            before publish
          </p>
        )}
      </section>

      <section className="rounded-[16px] border border-border bg-card p-5 sm:p-6">
        <h2 className="mb-1 text-[15px] font-semibold text-ink">Quiz bank</h2>
        <p className="mb-4 text-[13px] text-subtle">
          5 questions per module · mapped to learning objectives
        </p>
        <div className="grid gap-3 sm:grid-cols-4">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="rounded-[11px] border border-border bg-canvas px-4 py-3 text-center"
            >
              <span className="font-mono text-[11px] text-verdant">M{mod.number}</span>
              <p className="mt-1 text-[20px] font-semibold text-ink">5</p>
              <p className="text-[11px] text-subtle">questions</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-body">
          <span className="font-semibold text-ink">{totalQuestions}</span> total
          questions · last edited 8 Mar 2026
        </p>
      </section>

      <section className="rounded-[16px] border border-apricot/25 bg-apricot-soft p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-[15px] font-semibold text-apricot-fg">
              Review workflow
            </h2>
            <p className="mt-0.5 text-[13px] text-body">
              Content cannot go live until a named health reviewer signs off
            </p>
          </div>
          <span className="rounded-full bg-apricot px-2.5 py-1 text-[11px] font-semibold text-white">
            6 pending
          </span>
        </div>

        <div className="mb-4 rounded-[12px] border border-apricot/20 bg-card p-4">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-wider text-subtle">
            Assign reviewer
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1">
              <label className="mb-1.5 block text-[13px] font-medium text-ink">
                Health reviewer of record
              </label>
              <select
                className="h-9 w-full rounded-lg border border-input bg-background px-3 text-[13px]"
                defaultValue=""
                disabled
              >
                <option value="">Select clinician…</option>
                <option value="dr-mehta">Dr Anjali Mehta · Infectious disease</option>
                <option value="dr-kumar">Dr Rajesh Kumar · Public health</option>
              </select>
            </div>
            <Button variant="outline" className="h-9 shrink-0 rounded-[10px] bg-card px-4" disabled>
              <UserPlus data-icon="inline-start" />
              Assign
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {[
            { item: "Module 2 · Lesson 3", reviewer: "Unassigned", due: "14 Mar" },
            { item: "Module 2 · Lesson 4", reviewer: "Unassigned", due: "14 Mar" },
            { item: "Module 4 · Lesson 1", reviewer: "Dr Mehta", due: "16 Mar" },
            { item: "Module 4 · Quiz bank", reviewer: "Unassigned", due: "18 Mar" },
            { item: "Module 2 · Quiz bank", reviewer: "Unassigned", due: "18 Mar" },
            { item: "Course-level disclaimer", reviewer: "Unassigned", due: "20 Mar" },
          ].map((row) => (
            <div
              key={row.item}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-card/80 px-4 py-2.5 text-[13px]"
            >
              <span className="font-medium text-ink">{row.item}</span>
              <span className="text-subtle">{row.reviewer}</span>
              <span className="font-mono text-[11.5px] text-apricot-fg">{row.due}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
