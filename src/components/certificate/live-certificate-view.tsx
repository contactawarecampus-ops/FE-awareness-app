"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { Award, Copy, Download } from "lucide-react";
import { toast } from "sonner";
import { BrandLockup } from "@/components/brand/logo";
import {
  CertificateCanvas,
  downloadCertificatePdf,
  type CertificateData,
} from "@/components/certificate";
import { Button } from "@/components/ui/button";

type LiveCertificateProps = {
  cert: {
    code: string;
    studentName: string;
    college: string;
    courseTitle: string;
    scorePercent: number;
    completedOn: string;
    passThresholdPercent?: number;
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
      scorePercent: cert.scorePercent,
      passThresholdPercent: cert.passThresholdPercent ?? 70,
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

  return (
    <div className="min-h-dvh bg-[#EDE9E3]">
      <header className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <BrandLockup size="md" />
        <div className="flex flex-wrap gap-2">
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
            {pending ? "Generating…" : ready ? "Download PDF" : "Preparing…"}
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <section className="mb-8 flex flex-col items-center gap-3 py-4 text-center">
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

        <div className="overflow-x-auto rounded-[4px]">
          <div className="min-w-[720px]">
            <CertificateCanvas data={data} onReady={onReady} />
          </div>
        </div>
      </main>
    </div>
  );
}
