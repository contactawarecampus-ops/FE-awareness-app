"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api/client";
import { forgotPasswordSchema } from "@/lib/security/validation";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email");
      return;
    }

    setPending(true);
    try {
      await api.post<{ message: string }>(
        "/api/auth/forgot-password",
        parsed.data,
      );
      setSent(true);
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to send reset email right now.";
      setError(message);
      toast.error(message);
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="flex flex-1 flex-col gap-6">
        <div className="grid size-14 place-items-center rounded-full bg-mint text-verdant">
          <Mail className="size-7" />
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="font-display text-[32px] leading-tight text-ink">
            Check your inbox.
          </h1>
          <p className="text-[15px] leading-relaxed text-body">
            If an account exists for{" "}
            <span className="font-medium text-ink">{email}</span>, we&apos;ve
            sent a reset link. It expires in one hour.
          </p>
        </div>
        <Button
          variant="outline"
          className="h-12 min-h-12 w-fit rounded-xl"
          render={<Link href="/login" />}
          nativeButton={false}
        >
          <ArrowLeft data-icon="inline-start" />
          Back to log in
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Link
          href="/login"
          className="inline-flex w-fit items-center gap-1.5 text-[13px] font-medium text-verdant hover:underline"
        >
          <ArrowLeft className="size-3.5" />
          Back to log in
        </Link>
        <h1 className="font-display text-[32px] leading-tight text-ink sm:text-[36px]">
          Reset your password
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          Enter your college email and we&apos;ll send a reset link. No health
          questions, ever.
        </p>
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-[14px] text-ink">
            College email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@democollege.edu"
            className={fieldClass}
            disabled={pending}
          />
        </div>

        {error ? (
          <p className="rounded-xl border border-apricot/40 bg-apricot-soft px-4 py-3 text-[13.5px] text-apricot-fg" role="alert">
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={pending}
          className="h-12 min-h-12 rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]"
        >
          {pending ? "Sending…" : "Send reset link"}
        </Button>
      </form>
    </div>
  );
}
