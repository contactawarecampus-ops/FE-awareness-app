import { AlertCircle, Mail, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COLLEGE_STATS } from "@/lib/data";

export default function CollegeInvitationsPage() {
  const module3Drop = COLLEGE_STATS.funnel.find((s) => s.warn);
  const stalled =
    module3Drop && COLLEGE_STATS.funnel[2]
      ? COLLEGE_STATS.funnel[2].value - module3Drop.value
      : 73;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <header>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
          Invitations
        </h1>
        <p className="mt-1 text-[14px] text-body">
          Upload a CSV of college emails to invite students
        </p>
      </header>

      <section className="rounded-[16px] border border-border bg-card p-6">
        <div className="flex flex-col items-center gap-4 rounded-[14px] border-2 border-dashed border-border bg-canvas px-6 py-10 text-center">
          <div className="grid size-12 place-items-center rounded-full bg-mint text-verdant">
            <Upload className="size-5" />
          </div>
          <div>
            <p className="text-[15px] font-semibold text-ink">
              Drop your CSV here
            </p>
            <p className="mt-1 text-[13px] text-subtle">
              Required columns: email, department, year (optional)
            </p>
          </div>
          <Button variant="outline" className="h-9 rounded-[10px] bg-card px-4">
            Choose file
          </Button>
        </div>

        <div className="mt-5 rounded-[12px] bg-muted/50 p-4">
          <p className="mb-2 text-[12px] font-medium uppercase tracking-wider text-subtle">
            Sample format
          </p>
          <pre className="overflow-x-auto font-mono text-[11.5px] leading-relaxed text-body">
            {`email,department,year
student1@democollege.edu,B.Sc Nursing,2
student2@democollege.edu,B.E,3`}
          </pre>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <div className="text-[13px] text-body">
            <span className="font-semibold text-ink">
              {COLLEGE_STATS.invited.toLocaleString()}
            </span>{" "}
            students currently invited
          </div>
          <Button className="h-9 rounded-[10px] px-4" disabled>
            Send invitations
          </Button>
        </div>
      </section>

      <section className="rounded-[16px] border border-apricot/30 bg-apricot-soft p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2 text-[14px] font-semibold text-apricot-fg">
          <AlertCircle className="size-4" />
          Reminder: Module 3 drop-offs
        </div>
        <p className="mb-4 text-[13.5px] leading-relaxed text-body">
          {stalled} students reached Module 2 but have not started Module 3
          (Consent & relationships) — the steepest drop in your cohort. A targeted
          reminder email can recover 15–20% of stalled learners.
        </p>
        <Button variant="outline" className="h-9 rounded-[10px] border-apricot/40 bg-card px-4 text-apricot-fg hover:bg-apricot-soft">
          <Mail data-icon="inline-start" />
          Draft reminder for Module 3
        </Button>
      </section>

      <section className="rounded-[16px] border border-border bg-card p-5">
        <h2 className="mb-3 text-[14px] font-semibold text-ink">Recent batches</h2>
        <div className="flex flex-col gap-2">
          {[
            { date: "12 Mar 2026", count: 420, status: "Sent" },
            { date: "28 Feb 2026", count: 820, status: "Sent" },
          ].map((batch) => (
            <div
              key={batch.date}
              className="flex items-center justify-between rounded-[10px] bg-canvas px-4 py-3 text-[13px]"
            >
              <span className="text-body">{batch.date}</span>
              <span className="text-subtle">{batch.count} invites</span>
              <span className="rounded-full bg-mint px-2 py-0.5 text-[11px] font-medium text-deep">
                {batch.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
