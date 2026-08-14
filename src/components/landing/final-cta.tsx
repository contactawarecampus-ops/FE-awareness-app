import Link from "next/link";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section id="bring" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-verdant">
          For colleges
        </p>
        <h2 className="mx-auto mt-3 max-w-xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Build a campus that cares.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-body">
          Give your students the knowledge they need to stay informed, safe, and
          well — beyond the classroom.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            className="h-12 rounded-xl px-6 text-[15px]"
            render={<Link href="/contact" />}
            nativeButton={false}
          >
            Bring AwareCampus to your college
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-12 rounded-xl bg-card px-6 text-[15px]"
            render={
              <a
                href="/assets/awarecampus-sample-report.pdf"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            nativeButton={false}
          >
            See a sample report
          </Button>
        </div>
      </div>
    </section>
  );
}
