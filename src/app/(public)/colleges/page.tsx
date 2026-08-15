import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Upload, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "For colleges",
  description:
    "Private student awareness programmes with NAAC/IQAC-ready outcome reports. Free pilot for Karnataka colleges — one CSV to start.",
};

export default function CollegesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-5">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
          For colleges
        </span>
        <h1 className="font-display text-[36px] leading-tight text-ink sm:text-[44px]">
          The evidence your IQAC already needs.
        </h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-body">
          Run private, structured student awareness programmes with completion
          tracking and accreditation-ready reports. First programme:{" "}
          <span className="font-semibold text-ink">HIV &amp; Sexual Health.</span>{" "}
          Free pilot for Karnataka colleges.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button
            size="lg"
            className="h-12 rounded-xl px-6"
            render={<Link href="/contact" />}
            nativeButton={false}
          >
            Request a free pilot
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-12 rounded-xl px-6"
            render={<Link href="/sample-report" />}
            nativeButton={false}
          >
            See a sample report
          </Button>
        </div>
      </div>

      <section className="mt-12 grid gap-5">
        {[
          {
            icon: <Upload className="size-5" />,
            title: "Invite",
            body: "Upload one CSV of student emails. Ten minutes of one staff member's time.",
          },
          {
            icon: <Shield className="size-5" />,
            title: "Learn",
            body: "Students complete four modules in 45 minutes, privately. Reminders are automatic.",
          },
          {
            icon: <FileText className="size-5" />,
            title: "Report",
            body: "Export a department-wise outcome report structured for NAAC Criterion 5.1, 7.1.1 and 7.1.11.",
          },
        ].map((step) => (
          <div
            key={step.title}
            className="flex gap-4 rounded-[18px] border border-border bg-card p-5"
          >
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-verdant">
              {step.icon}
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-ink">{step.title}</h2>
              <p className="mt-1 text-[14px] leading-relaxed text-body">
                {step.body}
              </p>
            </div>
          </div>
        ))}
      </section>

      <p className="mt-10 text-[14px] leading-relaxed text-subtle">
            Your institution receives completion data. It never receives — and
            cannot request — a student&apos;s answers or anonymous questions.
            Data is stored and processed in India.
      </p>
    </div>
  );
}
