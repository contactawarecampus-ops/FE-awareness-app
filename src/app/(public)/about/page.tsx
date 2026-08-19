import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/landing/page-intro";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About",
  description:
    "AwareCampus is the layer of education that helps students navigate life beyond their degree — doctor-reviewed, privacy-first, built for campuses.",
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
      "Each module carries a review state and a named reviewer of record. Nothing goes live without sign-off.",
  },
  {
    title: "Never diagnoses or treats",
    detail:
      "AwareCampus educates. It does not replace a doctor, counsellor, or testing centre.",
  },
  {
    title: "Updated when guidance changes",
    detail:
      "Public-health recommendations evolve. We track source documents and revise content when they do.",
  },
];

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <PageIntro kicker="About" title="Beyond the Classroom.">
        <p>
          AwareCampus isn&apos;t another academic platform. It&apos;s the layer
          of education that helps students navigate life beyond their degree —
          health, safety, wellbeing, relationships, and awareness.
        </p>
        <p>
          Students learn privately. Colleges see campus-level outcomes, not
          personal details.
        </p>
      </PageIntro>

      <section className="mt-14 border-t border-border pt-10">
        <h2 className="font-display text-xl font-bold text-ink">
          Content governance
        </h2>
        <dl className="mt-8 divide-y divide-border">
          {governance.map((item) => (
            <div key={item.title} className="grid gap-2 py-6 first:pt-0 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-10">
              <dt className="font-display text-[16px] font-bold text-ink">
                {item.title}
              </dt>
              <dd className="text-[15px] leading-relaxed text-body">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-6 border-t border-border pt-10">
        <h2 className="font-display text-xl font-bold text-ink">Get in touch</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-body">
          Questions about bringing AwareCampus to your campus, or about the
          content itself?
        </p>
        <a
          href={CONTACT_MAILTO}
          className="mt-3 inline-block text-[15px] font-medium text-verdant underline-offset-4 hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        <div className="mt-6">
          <Button
            className="h-11 rounded-xl px-5"
            render={<Link href="/contact" />}
            nativeButton={false}
          >
            Contact form
          </Button>
        </div>
      </section>
    </article>
  );
}
