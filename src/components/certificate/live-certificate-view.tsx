"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { Award, Check, Copy, Download, Share2 } from "lucide-react";
import { toast } from "sonner";
import { BrandLockup } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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
  /** Hub / list page — defaults to /certificate */
  backHref?: string;
};

export function LiveCertificateView({
  cert,
  backHref = "/certificate",
}: LiveCertificateProps) {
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
      verifyLabel: "awarecampus.com/verify",
    }),
    [appUrl, cert],
  );

  const verifyDisplay = useMemo(() => {
    try {
      const u = new URL(data.verifyUrl);
      return `${u.host}${u.pathname}`;
    } catch {
      return data.verifyUrl.replace(/^https?:\/\//, "");
    }
  }, [data.verifyUrl]);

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

  async function onShare() {
    const shareData = {
      title: "AwareCampus certificate",
      text: `${cert.studentName} completed ${cert.courseTitle} on AwareCampus.`,
      url: data.verifyUrl,
    };
    try {
      if (typeof navigator.share === "function") {
        await navigator.share(shareData);
        return;
      }
      await onCopyVerify();
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      await onCopyVerify();
    }
  }

  // Keep "Download" in the accessible name even while the canvas/QR is
  // warming up so the control is discoverable (and E2E-stable).
  const downloadLabel = pending ? "Generating PDF…" : "Download PDF";

  const preview = (
    <CertificatePreviewFrame className="rounded-xl sm:rounded-[4px]">
      <CertificateCanvas data={data} onReady={onReady} />
    </CertificatePreviewFrame>
  );

  return (
    <div className="min-h-dvh bg-deep sm:bg-[#EDE9E3]">
      {/* Mobile — minimal back only (no logo chip) */}
      <header className="flex items-center justify-between px-4 pb-1 pt-[max(1rem,env(safe-area-inset-top))] sm:hidden">
        <Link
          href={backHref}
          className="text-[13px] font-medium text-[#8FCDB8] underline-offset-2 hover:underline"
        >
          All certificates
        </Link>
      </header>

      {/* Desktop header */}
      <header className="mx-auto hidden max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:flex sm:px-6">
        <BrandLockup size="md" />
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            variant="outline"
            className="h-11 rounded-xl"
            render={<Link href={backHref} />}
            nativeButton={false}
          >
            All certificates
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
      </header>

      <main className="mx-auto flex w-full max-w-lg flex-col px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 sm:max-w-6xl sm:px-6 sm:pb-12 sm:pt-0">
        {/* Mobile hero */}
        <div className="mb-5 text-center sm:hidden">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8FCDB8]">
            Course complete
          </p>
          <h1 className="mt-2 font-display text-[32px] leading-[1.15] text-white">
            This one is yours.
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-white/70">
            You&apos;ve been certified in{" "}
            <span className="font-medium text-[#B8D9CE]">{cert.courseTitle}</span>
            {" "}
            with a score of{" "}
            <span className="font-semibold text-white">{cert.scorePercent}%</span>.
          </p>
        </div>

        {/* Desktop hero */}
        <section className="mb-8 hidden flex-col items-center gap-3 py-4 text-center sm:flex">
          <div className="grid size-14 place-items-center rounded-full bg-mint">
            <Award className="size-7 text-verdant" />
          </div>
          <h1 className="font-display text-[32px] leading-tight text-ink">
            You earned it.
          </h1>
          <p className="max-w-lg text-[15px] leading-relaxed text-body">
            {cert.studentName}, you completed {cert.courseTitle}. Your
            certificate is ready to share or print.
          </p>
        </section>

        {/* Shared certificate preview — white inset card on mobile */}
        <div className="rounded-2xl bg-white p-2.5 shadow-[0_16px_48px_rgba(0,0,0,0.28)] sm:rounded-none sm:bg-transparent sm:p-0 sm:shadow-none">
          {preview}
        </div>

        {/* Mobile actions + verify */}
        <div className="mt-5 flex flex-col gap-4 sm:hidden">
          <div className="flex items-stretch gap-2.5">
            <Button
              className={cn(
                "h-12 flex-1 rounded-xl bg-white text-deep hover:bg-white/92",
                "text-[15px] font-semibold shadow-none",
              )}
              disabled={pending || !ready}
              onClick={() => void onDownload()}
            >
              <Download data-icon="inline-start" className="size-4" />
              {downloadLabel}
            </Button>
            <Button
              type="button"
              aria-label="Share certificate"
              className="size-12 shrink-0 rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/15"
              onClick={() => void onShare()}
            >
              <Share2 className="size-5" />
            </Button>
          </div>

          <section className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
            <p className="text-[13px] font-semibold text-white">
              Your verification link
            </p>
            <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-black/25 px-3 py-2.5">
              <p className="min-w-0 flex-1 truncate font-mono text-[12px] text-[#B8D9CE]">
                {verifyDisplay}
              </p>
              <button
                type="button"
                onClick={() => void onCopyVerify()}
                className="grid size-9 shrink-0 place-items-center rounded-lg text-[#8FCDB8] hover:bg-white/10"
                aria-label="Copy verification link"
              >
                <Copy className="size-4" />
              </button>
            </div>
            <p className="mt-2.5 text-[12px] leading-relaxed text-white/55">
              Anyone with this link can confirm the certificate is real — never
              your answers or health details.
            </p>
          </section>

          <p className="flex items-center justify-center gap-2 pb-2 pt-2 text-[12px] text-white/45">
            <Check className="size-3.5 text-[#8FCDB8]" aria-hidden />
            Also saved to your profile — retrievable any time
          </p>
        </div>
      </main>
    </div>
  );
}
