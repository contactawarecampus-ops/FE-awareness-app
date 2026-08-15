import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "For students",
  description:
    "45 minutes. Four modules. Completely private. Your college sees that you finished — never what you asked, and never what you answered.",
};

export default function StudentsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-5">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
          For students
        </span>
        <h1 className="font-display text-[36px] leading-tight text-ink sm:text-[44px]">
          The health class your college never gave you.
        </h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-body">
          45 minutes. Four modules. Completely private. Your college sees that
          you finished — never what you asked, and never what you answered.
        </p>
        <p className="text-[14px] leading-relaxed text-subtle">
          Free through your college · Verifiable certificate · Ask anything
          anonymously
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button
            size="lg"
            className="h-12 rounded-xl px-6"
            render={<Link href="/register" />}
            nativeButton={false}
          >
            Start the course
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-12 rounded-xl px-6"
            render={<Link href="/contact?intent=student-demand" />}
            nativeButton={false}
          >
            My college isn&apos;t on AwareCampus →
          </Button>
        </div>
      </div>

      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "Private by design",
            body: "No HIV status, test results, or sexual history — ever asked.",
          },
          {
            title: "Ask anonymously",
            body: "Get answers to real questions without attaching your name.",
          },
          {
            title: "Certificate you can verify",
            body: "Finish the assessment and share a certificate anyone can check.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-[18px] border border-border bg-card p-5"
          >
            <h2 className="text-[15px] font-semibold text-ink">{item.title}</h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-body">
              {item.body}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
