"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { Award, Copy, Download } from "lucide-react";
import { toast } from "sonner";
import { BrandLockup } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { CertificateCanvas } from "./certificate-canvas";
import { CertificatePreviewFrame } from "./certificate-preview-frame";
import { downloadCertificatePdf } from "./download-certificate-pdf";
import type { CertificateData } from "./types";

type LiveCertificateProps = {
  cert: {
    code: string;
    studentName: string;
    college: string;
    courseTitle: string;
    scorePercent: number;
    completedOn: string;
  };
};

export function LiveCertificateView({ cert }: LiveCertificateProps) {
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);

  const appUrl = (
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  const data: CertificateData = useMemo(
    () => ({
      studentName: cert.studentName,
      college: cert.college,
      courseTitle: cert.courseTitle,
      code: cert.code,
      completedOn: cert.completedOn,
      verifyUrl: `${appUrl}/verify/${encodeURIComponent(cert.code)}`,
      verifyLabel: "awarecampus.app/verify",
    }),
    [appUrl, cert],
  );

  const onReady = useCallback(() => setReady(true), []);

  async function onDownload() {
    setPending(true);
    try {
      await downloadCertificatePdf(data);
      toast.success("Certificate downloaded");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not generate the PDF",
      );
    } finally {
      setPending(false);
    }
  }

  async function onCopyVerify() {
    try {
      await navigator.clipboard.writeText(data.verifyUrl);
      toast.success("Verify link copied");
    } catch {
      toast.error("Could not copy link");
    }
  }

  const downloadLabel = pending
    ? "Generating…"
    : ready
      ? "Download PDF"
      : "Preparing…";

  return (
    <div className="min-h-dvh bg-[#EDE9E3]">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <BrandLockup size="md" />
        {/* Desktop actions */}
        <div className="hidden flex-wrap justify-end gap-2 sm:flex">
          <Button
            variant="outline"
            className="h-11 rounded-xl"
            render={<Link href="/dashboard" />}
            nativeButton={false}
          >
            Back to course
          </Button>
          <Button
            variant="outline"
            className="h-11 rounded-xl"
            onClick={() => void onCopyVerify()}
          >
            <Copy data-icon="inline-start" />
            Copy verify link
          </Button>
          <Button
            className="h-11 rounded-xl"
            disabled={pending || !ready}
            onClick={() => void onDownload()}
          >
            <Download data-icon="inline-start" />
            {downloadLabel}
          </Button>
        </div>
        {/* Mobile: compact back only — primary actions sit in sticky bar */}
        <Button
          variant="outline"
          className="h-10 rounded-xl sm:hidden"
          render={<Link href="/dashboard" />}
          nativeButton={false}
        >
          Back
        </Button>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-[calc(7.5rem+env(safe-area-inset-bottom))] sm:px-6 sm:pb-12">
        <section className="mb-6 flex flex-col items-center gap-3 py-2 text-center sm:mb-8 sm:py-4">
          <div className="grid size-14 place-items-center rounded-full bg-mint">
            <Award className="size-7 text-verdant" />
          </div>
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[32px]">
            You earned it.
          </h1>
          <p className="max-w-lg text-[15px] leading-relaxed text-body">
            {cert.studentName}, you completed {cert.courseTitle} with a score of{" "}
            {cert.scorePercent}%. Your certificate is ready to share or print.
          </p>
        </section>

        <CertificatePreviewFrame>
          <CertificateCanvas data={data} onReady={onReady} />
        </CertificatePreviewFrame>

        <p className="mt-3 text-center text-[12px] text-subtle sm:hidden">
          Preview is scaled to fit — PDF downloads at full A4 landscape.
        </p>
      </main>

      {/* Mobile sticky actions */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#D8DDE3] bg-[#EDE9E3]/95 px-4 pt-3 backdrop-blur-sm pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
        <Button
          className="h-12 w-full rounded-xl"
          disabled={pending || !ready}
          onClick={() => void onDownload()}
        >
          <Download data-icon="inline-start" />
          {downloadLabel}
        </Button>
        <Button
          variant="outline"
          className="mt-2 h-11 w-full rounded-xl"
          onClick={() => void onCopyVerify()}
        >
          <Copy data-icon="inline-start" />
          Copy verify link
        </Button>
      </div>
    </div>
  );
}
