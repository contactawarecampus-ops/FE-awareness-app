"use client";

import Link from "next/link";
import { Award, Copy, Download, Share2 } from "lucide-react";
import { BrandLockup } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  COLLEGE_NAME,
  COURSE_TITLE,
  STUDENT,
} from "@/lib/data";
import { toast } from "sonner";

const CERT_ID = "KW-2026-000001";

export default function CertificatePage() {
  const fullName = `${STUDENT.firstName} ${STUDENT.lastName}`;

  function handleCopy() {
    navigator.clipboard?.writeText(
      `${window.location.origin}/verify/${CERT_ID}`,
    );
    toast.success("Verification link copied");
  }

  function handleShare() {
    if (navigator.share) {
      void navigator.share({
        title: "AwareCampus Certificate",
        text: `${fullName} completed ${COURSE_TITLE}`,
        url: `${window.location.origin}/verify/${CERT_ID}`,
      });
    } else {
      handleCopy();
    }
  }

  return (
    <div className="min-h-dvh bg-canvas">
      <header className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <BrandLockup size="md" />
        <Button variant="outline" className="h-11 rounded-xl" render={<Link href="/learn" />} nativeButton={false}>Back to course</Button>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <section className="mb-8 flex flex-col items-center gap-4 py-6 text-center lg:hidden">
          <div className="grid size-16 place-items-center rounded-full bg-mint">
            <Award className="size-8 text-verdant" />
          </div>
          <h1 className="font-display text-[32px] leading-tight text-ink">
            You earned it.
          </h1>
          <p className="max-w-sm text-[15px] leading-relaxed text-body">
            {fullName}, you completed {COURSE_TITLE} with a score of 85%.
            Your certificate is ready to share or print.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Button className="h-11 rounded-xl" onClick={handleShare}>
              <Share2 data-icon="inline-start" />
              Share
            </Button>
            <Button
              variant="outline"
              className="h-11 rounded-xl"
              onClick={() => window.print()}
            >
              <Download data-icon="inline-start" />
              Save PDF
            </Button>
            <Button variant="outline" className="h-11 rounded-xl" onClick={handleCopy}>
              <Copy data-icon="inline-start" />
              Copy link
            </Button>
          </div>
        </section>

        <section
          id="certificate-sheet"
          className="certificate-sheet mx-auto max-w-2xl rounded-[4px] border border-border bg-white p-8 shadow-[0_8px_40px_rgba(16,21,28,0.12)] sm:p-12 print:shadow-none"
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-verdant">
                Certificate of completion
              </span>
              <span className="text-[13px] text-subtle">AwareCampus · {COLLEGE_NAME}</span>
            </div>

            <div className="my-2 size-20 rounded-full border-2 border-verdant/30 bg-mint" />

            <p className="text-[15px] text-body">This certifies that</p>
            <h2 className="font-display text-[36px] leading-tight text-ink sm:text-[42px]">
              {fullName}
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-body">
              has successfully completed{" "}
              <span className="font-medium text-ink">{COURSE_TITLE}</span>,
              demonstrating knowledge of HIV awareness, sexual health, consent,
              and stigma reduction.
            </p>

            <div className="mt-4 flex w-full max-w-sm flex-col gap-2 border-t border-border pt-6">
              <div className="flex justify-between text-[13px]">
                <span className="text-subtle">Date</span>
                <span className="font-medium text-ink">29 July 2026</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-subtle">Score</span>
                <span className="font-medium text-ink">85%</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-subtle">Certificate ID</span>
                <span className="font-mono font-medium text-verdant">{CERT_ID}</span>
              </div>
            </div>

            <Link
              href={`/verify/${CERT_ID}`}
              className="mt-2 text-[13px] font-medium text-verdant hover:underline"
            >
              Verify at awarecampus.in/verify/{CERT_ID}
            </Link>
          </div>
        </section>

        <div className="mt-6 hidden flex-wrap justify-center gap-2 lg:flex">
          <Button className="h-11 rounded-xl" onClick={handleShare}>
            <Share2 data-icon="inline-start" />
            Share certificate
          </Button>
          <Button
            variant="outline"
            className="h-11 rounded-xl"
            onClick={() => window.print()}
          >
            <Download data-icon="inline-start" />
            Print / save PDF
          </Button>
          <Button variant="outline" className="h-11 rounded-xl" onClick={handleCopy}>
            <Copy data-icon="inline-start" />
            Copy verification link
          </Button>
        </div>
      </main>

      <style jsx global>{`
        @media print {
          header,
          .lg\\:hidden {
            display: none !important;
          }
          body {
            background: white !important;
          }
          .certificate-sheet {
            box-shadow: none !important;
            border: none !important;
          }
        }
      `}</style>
    </div>
  );
}
