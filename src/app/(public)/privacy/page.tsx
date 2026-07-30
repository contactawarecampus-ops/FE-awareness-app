import type { Metadata } from "next";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { Button } from "@/components/ui/button";
import { PRIVACY_COLLECT, PRIVACY_NEVER } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What AwareCampus collects, what it never asks for, and how anonymous questions stay separate from your learning identity.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-6">
        <PrivacyChip label="Your data, explained plainly" />
        <h1 className="font-display text-[36px] leading-tight text-ink sm:text-[44px]">
          What we collect, in one page.
        </h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-body">
          AwareCampus is built for campuses where trust matters. This is the full
          picture — no legal fog, no buried footnotes.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-6">
        <section className="flex flex-col gap-4 rounded-[20px] border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-[10px] bg-mint text-verdant">
              <ShieldCheck className="size-4" />
            </div>
            <h2 className="text-lg font-semibold text-ink">What we collect</h2>
          </div>
          <div className="flex flex-col gap-3">
            {PRIVACY_COLLECT.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-1 rounded-2xl border border-border bg-canvas p-4"
              >
                <span className="text-[15px] font-semibold text-ink">
                  {item.title}
                </span>
                <span className="text-[14px] leading-relaxed text-subtle">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-[20px] border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-[10px] bg-privacy-soft text-privacy-fg">
              <Lock className="size-4" />
            </div>
            <h2 className="text-lg font-semibold text-ink">What we never ask</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRIVACY_NEVER.map((item) => (
              <span
                key={item}
                className="rounded-full bg-privacy-soft px-3.5 py-2 text-[13px] font-medium text-privacy-fg"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-[20px] bg-ink p-6 text-white sm:p-8">
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#A79EE8]">
            Anonymous questions
          </span>
          <h2 className="font-display text-[28px] leading-tight sm:text-[32px]">
            Two records. No join key.
          </h2>
          <p className="text-[15px] leading-relaxed text-white/65">
            When you ask a question anonymously, it is stored in a separate
            record from your learning identity. There is no shared identifier
            that could link the two — not a user ID, not a session token, not a
            timestamp pairing.
          </p>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <SeparationCard
              title="Learning identity"
              items={[
                "Name and college email",
                "Module progress",
                "Quiz scores",
                "Certificate status",
              ]}
              tone="verdant"
            />
            <SeparationCard
              title="Question record"
              items={[
                "Question text only",
                "No name attached",
                "No account link",
                "No join key exists",
              ]}
              tone="privacy"
            />
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-[20px] border border-border bg-mint p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold text-ink">Your data, your call</h2>
            <p className="max-w-md text-[15px] leading-relaxed text-body">
              Export everything we hold about you, or request permanent deletion.
              No ticket queue, no phone tree.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="h-12 min-h-12 rounded-xl bg-card px-5 text-[15px]" render={<Link href="/profile" />} nativeButton={false}>Export my data</Button>
            <Button variant="outline" className="h-12 min-h-12 rounded-xl border-destructive/30 bg-card px-5 text-[15px] text-destructive hover:bg-destructive/5" render={<Link href="/profile" />} nativeButton={false}>Delete my account</Button>
          </div>
        </section>
      </div>
    </div>
  );
}

function SeparationCard({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "verdant" | "privacy";
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/12 bg-white/5 p-5">
      <span
        className={`text-[13px] font-semibold ${tone === "verdant" ? "text-[#8FCDB8]" : "text-[#A79EE8]"}`}
      >
        {title}
      </span>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="text-[14px] text-white/80">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
