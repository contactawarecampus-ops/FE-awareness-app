"use client";

import { useCallback, useState } from "react";
import { Download } from "lucide-react";
import {
  CertificateCanvas,
  SAMPLE_CERTIFICATE,
  downloadCertificatePdf,
} from "@/components/certificate";
import { Button } from "@/components/ui/button";

export default function CertificatePreviewPage() {
  const [pending, setPending] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onReady = useCallback(() => setReady(true), []);

  async function onDownloadSample() {
    setPending(true);
    setError(null);
    try {
      await downloadCertificatePdf(SAMPLE_CERTIFICATE);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not generate the PDF",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-dvh bg-[#EDE9E3]">
      <header className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
            Design preview · not wired
          </p>
          <h1 className="font-display text-[22px] text-ink sm:text-[26px]">
            Certificate of completion
          </h1>
          <p className="mt-1 text-[13px] text-body">
            Sample data — review layout before connecting to{" "}
            <code className="text-[12px]">/certificate</code>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            className="h-10 rounded-xl"
            disabled={pending || !ready}
            onClick={() => void onDownloadSample()}
          >
            <Download data-icon="inline-start" />
            {pending
              ? "Generating…"
              : ready
                ? "Download sample PDF"
                : "Preparing…"}
          </Button>
        </div>
      </header>

      {error ? (
        <p className="mx-auto mb-4 max-w-6xl px-4 text-[13px] text-destructive sm:px-6">
          {error}
        </p>
      ) : null}

      <main className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="overflow-x-auto rounded-[4px]">
          <div className="min-w-[720px]">
            <CertificateCanvas
              data={SAMPLE_CERTIFICATE}
              onReady={onReady}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
