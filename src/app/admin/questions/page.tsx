import { modules } from "@/lib/data";

const SAMPLE_QUESTIONS = [
  {
    id: "q1",
    module: 1,
    prompt: "Can you get HIV from sharing a water bottle?",
    type: "Multiple choice",
    reviewed: true,
  },
  {
    id: "q2",
    module: 1,
    prompt: "Which body fluids can transmit HIV?",
    type: "Multiple choice",
    reviewed: true,
  },
  {
    id: "q3",
    module: 2,
    prompt: "Which is the only reliable way to know if you have an STI?",
    type: "Multiple choice",
    reviewed: false,
  },
  {
    id: "q4",
    module: 2,
    prompt: "Many STIs are asymptomatic — true or false?",
    type: "True / false",
    reviewed: false,
  },
  {
    id: "q5",
    module: 3,
    prompt: "Consent can be withdrawn at any point — true or false?",
    type: "True / false",
    reviewed: true,
  },
  {
    id: "q6",
    module: 4,
    prompt: "A friend shares a rumour about HIV — what's most helpful to say?",
    type: "Scenario",
    reviewed: false,
  },
];

export default function AdminQuestionsPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <header>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
          Questions
        </h1>
        <p className="mt-1 text-[14px] text-body">
          40 questions in the quiz bank · 5 per module
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-4">
        {modules.map((mod) => (
          <div
            key={mod.id}
            className="rounded-[12px] border border-border bg-card px-4 py-3 text-center"
          >
            <span className="font-mono text-[11px] text-verdant">Module {mod.number}</span>
            <p className="mt-1 text-[22px] font-semibold text-ink">5</p>
            <p className="text-[11px] text-subtle">{mod.title}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-[14px] border border-border bg-card">
        <div className="border-b border-border bg-muted/40 px-4 py-2.5 text-[11px] font-medium uppercase tracking-wider text-subtle">
          Sample questions (showing 6 of 40)
        </div>
        {SAMPLE_QUESTIONS.map((q) => (
          <div
            key={q.id}
            className="flex flex-col gap-2 border-b border-border px-4 py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex items-center gap-2">
                <span className="font-mono text-[10px] text-verdant">M{q.module}</span>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-subtle">
                  {q.type}
                </span>
              </div>
              <p className="text-[13.5px] text-ink">{q.prompt}</p>
            </div>
            <span
              className={
                q.reviewed
                  ? "shrink-0 text-[11.5px] font-medium text-deep"
                  : "shrink-0 text-[11.5px] font-medium text-apricot-fg"
              }
            >
              {q.reviewed ? "Reviewed" : "Pending review"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
