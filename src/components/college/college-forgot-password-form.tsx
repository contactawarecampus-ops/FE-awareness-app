"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api/client";
import { forgotPasswordSchema } from "@/lib/security/validation";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

export function CollegeForgotPasswordForm() {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const parsed = forgotPasswordSchema.safeParse({
      email: form.get("email"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your email");
      return;
    }

    setPending(true);
    try {
      await api.post<{ message: string }>(
        "/api/college/auth/forgot-password",
        parsed.data,
      );
      setDone(true);
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to send reset email. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="flex flex-col items-start gap-4">
        <div className="grid size-12 place-items-center rounded-full bg-mint text-verdant">
          <Check className="size-6" />
        </div>
        <p className="text-[15px] leading-relaxed text-body">
          If that email is registered for an active college, you will receive
          reset instructions shortly.
        </p>
        <Link
          href="/college/login"
          className="text-[14px] font-medium text-verdant hover:underline"
        >
          Back to staff login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="email" className="text-[14px] text-ink">
          Work email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="dean@democollege.edu"
          className={fieldClass}
          disabled={pending}
        />
      </div>
      {error ? (
        <p className="text-[13px] text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <Button
        type="submit"
        className="h-12 min-h-12 rounded-xl text-[15px]"
        disabled={pending}
      >
        {pending ? "Sending…" : "Send reset link"}
      </Button>
      <Link
        href="/college/login"
        className="text-center text-[14px] font-medium text-verdant hover:underline"
      >
        Back to staff login
      </Link>
    </form>
  );
}
