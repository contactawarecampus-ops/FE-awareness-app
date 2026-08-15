import type { Metadata } from "next";
import Link from "next/link";
import { Check, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COURSE_TITLE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "How AwareCampus programmes are written, governed, and kept educational for Indian campuses.",
};

const governance = [
  {
    title: "Written for students, not clinicians",
    detail:
      "Plain language first. Every lesson explains what matters and what to do next — without jargon or fear.",
  },
  {
    title: "Reviewed before it ships",
    detail:
      "Each module is reviewed before publication. Nothing goes live without sign-off. Named reviewers of record will be listed here as reviews are completed.",
  },
  {
    title: "Never diagnoses or treats",
    detail:
      "AwareCampus educates. It does not replace a doctor, counsellor, or testing centre. For urgent help, contact a qualified provider or call 1097.",
  },
  {
    title: "Updated when guidance changes",
    detail:
      "Public-health recommendations evolve. We track source documents and revise content when they do.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-5">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
          About AwareCampus
        </span>
        <h1 className="font-display text-[36px] leading-tight text-ink sm:text-[44px]">
          A platform for structured student awareness programmes.
        </h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-body">
          AwareCampus helps colleges run private, measurable awareness
          programmes — starting in Karnataka. Students learn privately; colleges
          see aggregate outcomes, not personal details. First programme:{" "}
          <span className="font-semibold text-ink">HIV &amp; Sexual Health.</span>
        </p>
      </div>

      <section className="mt-10 flex flex-col gap-4 rounded-[20px] border border-border bg-card p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-ink">First programme</h2>
        <p className="text-[15px] leading-relaxed text-body">
          <strong className="font-semibold text-ink">{COURSE_TITLE}</strong> is a
          four-module programme (~45 minutes) offered through partner colleges.
          Students who complete it receive a verifiable certificate.
        </p>
        <Button
          variant="outline"
          className="mt-1 w-fit rounded-xl"
          render={<Link href="/register" />}
          nativeButton={false}
        >
          Start learning
        </Button>
      </section>

      <section className="mt-8 flex flex-col gap-5">
        <h2 className="font-display text-[28px] text-ink sm:text-[32px]">
          Content governance
        </h2>
        <div className="flex flex-col gap-4">
          {governance.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-[18px] border border-border bg-card p-5"
            >
              <div className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-[9px] bg-mint text-verdant">
                <Check className="size-4" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[15px] font-semibold text-ink">
                  {item.title}
                </span>
                <span className="text-[14px] leading-relaxed text-subtle">
                  {item.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 flex flex-col gap-5 rounded-[20px] bg-mint p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-ink">Get in touch</h2>
        <p className="text-[15px] leading-relaxed text-body">
          Questions about bringing AwareCampus to your campus, or about the
          content itself? Write to us directly.
        </p>
        <div className="flex flex-col gap-3">
          <ContactRow
            email="hello@awarecampus.com"
            label="Campus partnerships, content & general questions"
          />
        </div>
        <Button
          className="mt-1 h-12 min-h-12 w-fit rounded-xl px-6 text-[15px]"
          render={<Link href="/contact" />}
          nativeButton={false}
        >
          Request a free pilot
        </Button>
      </section>
    </div>
  );
}

function ContactRow({ email, label }: { email: string; label: string }) {
  return (
    <a
      href={`mailto:${email}`}
      className="flex min-h-12 items-center gap-3 rounded-xl border border-border bg-card px-4 transition-colors hover:border-verdant/30"
    >
      <Mail className="size-4 shrink-0 text-verdant" />
      <div className="flex flex-col gap-0.5">
        <span className="text-[15px] font-medium text-ink">{email}</span>
        <span className="text-[13px] text-subtle">{label}</span>
      </div>
    </a>
  );
}
