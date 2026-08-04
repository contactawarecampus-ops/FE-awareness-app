"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CERT_CODE_PATTERN } from "@/lib/security/constants";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 font-mono text-[15px] uppercase tracking-wide";

type VerifyCertificateFormProps = {
  initialCode?: string;
  className?: string;
};

export function VerifyCertificateForm({
  initialCode = "",
  className,
}: VerifyCertificateFormProps) {
  const router = useRouter();
  const [code, setCode] = useState(initialCode);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (!CERT_CODE_PATTERN.test(normalized)) {
      setError("Enter a code like AC-2026-000123");
      return;
    }
    setError(null);
    router.push(`/verify/${encodeURIComponent(normalized)}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex w-full flex-col gap-4", className)}
    >
      <div className="flex flex-col gap-2 text-left">
        <Label htmlFor="certificate-code" className="text-[13px] text-ink">
          Certificate code
        </Label>
        <Input
          id="certificate-code"
          name="code"
          value={code}
          onChange={(e) => {
            setCode(e.target.value.toUpperCase());
            if (error) setError(null);
          }}
          placeholder="AC-2026-000123"
          autoComplete="off"
          spellCheck={false}
          className={fieldClass}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "certificate-code-error" : undefined}
        />
        {error ? (
          <p
            id="certificate-code-error"
            className="text-[13px] text-apricot-fg"
          >
            {error}
          </p>
        ) : (
          <p className="text-[12.5px] text-subtle">
            Find this on the certificate under the QR code.
          </p>
        )}
      </div>
      <Button type="submit" className="h-12 min-h-12 rounded-xl">
        Verify certificate
      </Button>
    </form>
  );
}
