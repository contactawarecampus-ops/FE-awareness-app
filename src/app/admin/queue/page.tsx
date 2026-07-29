import { AlertCircle, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const QUEUE = [
  {
    id: "rq1",
    type: "Lesson",
    title: "Why many STIs have no symptoms at all",
    module: "Module 2",
    submitted: "10 Mar 2026",
    priority: "High",
    status: "pending",
  },
  {
    id: "rq2",
    type: "Lesson",
    title: "Telling reliable information from rumour",
    module: "Module 2",
    submitted: "10 Mar 2026",
    priority: "High",
    status: "pending",
  },
  {
    id: "rq3",
    type: "Quiz",
    title: "Module 2 quiz bank (5 questions)",
    module: "Module 2",
    submitted: "9 Mar 2026",
    priority: "Medium",
    status: "pending",
  },
  {
    id: "rq4",
    type: "Lesson",
    title: "Common myths that still circulate",
    module: "Module 4",
    submitted: "8 Mar 2026",
    priority: "Medium",
    status: "in_review",
    reviewer: "Dr Mehta",
  },
  {
    id: "rq5",
    type: "Quiz",
    title: "Module 4 quiz bank (5 questions)",
    module: "Module 4",
    submitted: "8 Mar 2026",
    priority: "Medium",
    status: "pending",
  },
  {
    id: "rq6",
    type: "Disclaimer",
    title: "Course-level medical disclaimer copy",
    module: "Course",
    submitted: "7 Mar 2026",
    priority: "Low",
    status: "pending",
  },
  {
    id: "rq7",
    type: "Lesson",
    title: "How HIV is and isn't transmitted",
    module: "Module 1",
    submitted: "1 Mar 2026",
    priority: "—",
    status: "approved",
    reviewer: "Dr Kumar",
  },
  {
    id: "rq8",
    type: "Lesson",
    title: "Consent is voluntary, informed and ongoing",
    module: "Module 3",
    submitted: "28 Feb 2026",
    priority: "—",
    status: "approved",
    reviewer: "Dr Mehta",
  },
];

export default function AdminQueuePage() {
  const pending = QUEUE.filter((q) => q.status === "pending").length;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
            Question queue
          </h1>
          <p className="mt-1 text-[14px] text-body">
            Clinical review queue · content must be signed off before publish
          </p>
        </div>
        <span className="rounded-full bg-privacy px-3 py-1.5 text-[12px] font-semibold text-white">
          {pending} pending
        </span>
      </header>

      <div className="overflow-hidden rounded-[14px] border border-border bg-card">
        <div className="grid grid-cols-[auto_1fr_auto_auto] gap-x-4 border-b border-border bg-muted/40 px-4 py-2.5 text-[11px] font-medium uppercase tracking-wider text-subtle sm:grid-cols-[auto_1fr_auto_auto_auto]">
          <span>Type</span>
          <span>Item</span>
          <span className="hidden sm:block">Submitted</span>
          <span>Status</span>
          <span className="hidden sm:block">Action</span>
        </div>
        {QUEUE.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-x-4 border-b border-border px-4 py-3.5 last:border-0 sm:grid-cols-[auto_1fr_auto_auto_auto]"
          >
            <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-subtle">
              {item.type}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13.5px] font-medium text-ink">
                {item.title}
              </p>
              <p className="text-[11.5px] text-subtle">
                {item.module}
                {item.reviewer && ` · ${item.reviewer}`}
              </p>
            </div>
            <span className="hidden text-[12px] text-subtle sm:block">
              {item.submitted}
            </span>
            <StatusPill status={item.status} />
            <div className="hidden sm:block">
              {item.status === "pending" && (
                <Button size="sm" variant="outline" className="h-7 text-[11px]">
                  Assign
                </Button>
              )}
              {item.status === "in_review" && (
                <Button size="sm" className="h-7 text-[11px]">
                  Review
                </Button>
              )}
              {item.status === "approved" && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-deep">
                  <Check className="size-3" />
                  Done
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="flex items-center gap-2 rounded-[12px] bg-apricot-soft px-4 py-3 text-[13px] text-apricot-fg">
        <AlertCircle className="size-4 shrink-0" />
        Publishing remains blocked until all high-priority items are reviewed.
        <Clock className="ml-auto size-4 shrink-0 opacity-60" />
      </p>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  if (status === "approved") {
    return (
      <span className="rounded-full bg-mint px-2 py-0.5 text-[10.5px] font-medium text-deep">
        Approved
      </span>
    );
  }
  if (status === "in_review") {
    return (
      <span className="rounded-full bg-apricot-soft px-2 py-0.5 text-[10.5px] font-medium text-apricot-fg">
        In review
      </span>
    );
  }
  return (
    <span className="rounded-full bg-muted px-2 py-0.5 text-[10.5px] font-medium text-subtle">
      Pending
    </span>
  );
}
