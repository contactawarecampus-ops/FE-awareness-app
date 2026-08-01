"use client";

import { useEffect, useState } from "react";
import { Libre_Baskerville } from "next/font/google";
import { cn } from "@/lib/utils";
import { certificateCanvasDomId } from "./dom-id";
import { generateCertificateQrDataUrl } from "./qr";
import {
  CERTIFICATE_DISCLAIMER,
  CERTIFICATE_TAGLINE,
  type CertificateData,
} from "./types";

const certificateSerif = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-certificate-serif",
  display: "swap",
});

type CertificateCanvasProps = {
  data: CertificateData;
  className?: string;
  /** When provided, skips client-side QR generation (useful for PDF prep). */
  qrDataUrl?: string | null;
  /** Called once the QR (and thus print-ready surface) is available. */
  onReady?: () => void;
};

export function CertificateCanvas({
  data,
  className,
  qrDataUrl: qrProp,
  onReady,
}: CertificateCanvasProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(qrProp ?? null);

  useEffect(() => {
    if (qrProp) {
      setQrDataUrl(qrProp);
      return;
    }
    let cancelled = false;
    void generateCertificateQrDataUrl(data.verifyUrl).then((url) => {
      if (!cancelled) setQrDataUrl(url);
    });
    return () => {
      cancelled = true;
    };
  }, [data.verifyUrl, qrProp]);

  useEffect(() => {
    if (qrDataUrl) onReady?.();
  }, [qrDataUrl, onReady]);

  return (
    <article
      id={certificateCanvasDomId(data.code)}
      className={cn(
        certificateSerif.variable,
        "relative aspect-[1100/700] w-full overflow-hidden bg-white text-ink shadow-[0_12px_48px_rgba(16,21,28,0.12)]",
        "font-sans",
        className,
      )}
      style={{ fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Top gradient rule */}
      <div
        className="absolute inset-x-0 top-0 h-[5px]"
        style={{
          background:
            "linear-gradient(90deg, #1B6B57 0%, #1B6B57 42%, #8FCDB8 78%, transparent 100%)",
        }}
      />

      {/* Concentric circles — right side decoration */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-[-8%] size-[72%] -translate-y-1/2"
      >
        {[1, 0.78, 0.56, 0.34].map((scale) => (
          <div
            key={scale}
            className="absolute inset-0 rounded-full border border-[#D8DDE3]/90"
            style={{
              transform: `scale(${scale})`,
            }}
          />
        ))}
      </div>

      <div className="relative flex h-full flex-col px-[4.2%] pb-0 pt-[3.6%]">
        {/* Header */}
        <header className="flex items-start justify-between gap-4">
          {/* Plain img — next/image breaks html-to-image PDF capture */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/awarecampus-logo.png"
            alt="AwareCampus"
            width={420}
            height={100}
            className="h-9 w-auto object-contain object-left sm:h-10"
          />
          <p className="pt-1 text-right text-[10px] font-medium tracking-[0.18em] text-[#9AA3AD] uppercase sm:text-[11px]">
            Certificate of completion
          </p>
        </header>

        {/* Body */}
        <div className="relative z-10 mt-[5.5%] max-w-[68%] flex-1">
          <p className="text-[13px] text-[#8A939C] sm:text-[14px]">
            This certifies that
          </p>
          <h1
            className="mt-2 text-[clamp(1.75rem,4.2vw,2.75rem)] leading-[1.15] font-normal text-[#10151C]"
            style={{ fontFamily: "var(--font-certificate-serif), Georgia, serif" }}
          >
            {data.studentName}
          </h1>
          <p className="mt-3 max-w-[36rem] text-[13px] leading-relaxed text-[#5C6570] sm:text-[14.5px]">
            has completed the{" "}
            <span className="font-semibold text-[#10151C]">{data.courseTitle}</span>{" "}
            and passed the final assessment.
          </p>

          {/* Meta grid */}
          <dl className="mt-[7%] grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 sm:gap-x-4">
            <MetaItem label="Institution" value={data.college} />
            <MetaItem label="Completed" value={data.completedOn} />
            <MetaItem label="Certificate ID" value={data.code} mono />
            <MetaItem
              label="Score"
              value={`${data.scorePercent}% · pass at ${data.passThresholdPercent}%`}
            />
          </dl>
        </div>

        {/* QR — bottom right of content area */}
        <div className="absolute right-[4.2%] bottom-[16%] z-10 flex flex-col items-center gap-1.5">
          <div className="rounded-[6px] bg-white p-1.5 shadow-[0_1px_0_rgba(16,21,28,0.04)] ring-1 ring-[#E6E9EC]">
            {qrDataUrl ? (
              // Data URLs — next/image is not suitable here
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={qrDataUrl}
                alt=""
                width={88}
                height={88}
                className="size-[72px] sm:size-[88px]"
              />
            ) : (
              <div className="size-[72px] animate-pulse bg-[#F0F2F4] sm:size-[88px]" />
            )}
          </div>
          <p className="text-[10px] tracking-wide text-[#9AA3AD]">
            {data.verifyLabel}
          </p>
        </div>

        {/* Footer bar */}
        <footer className="relative z-10 -mx-[4.2%] mt-auto flex items-end justify-between gap-6 bg-[#F3F1EC] px-[4.2%] py-3.5 sm:py-4">
          <p className="max-w-[58%] text-[9px] leading-relaxed text-[#8A939C] sm:text-[10px]">
            {CERTIFICATE_DISCLAIMER}
          </p>
          <p
            className="shrink-0 pb-0.5 text-right text-[12px] text-[#1B6B57] italic sm:text-[13.5px]"
            style={{ fontFamily: "var(--font-certificate-serif), Georgia, serif" }}
          >
            {CERTIFICATE_TAGLINE}
          </p>
        </footer>
      </div>
    </article>
  );
}

function MetaItem({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-[9px] font-medium tracking-[0.14em] text-[#9AA3AD] uppercase sm:text-[10px]">
        {label}
      </dt>
      <dd
        className={cn(
          "mt-1 text-[12px] leading-snug font-semibold text-[#10151C] sm:text-[13px]",
          mono && "font-mono text-[11px] sm:text-[12px]",
        )}
      >
        {value}
      </dd>
    </div>
  );
}
