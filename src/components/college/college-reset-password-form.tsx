"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api/client";
import { resetPasswordSchema } from "@/lib/security/validation";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

function CollegeResetPasswordFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = useMemo(
    () => (searchParams.get("token") ?? "").trim(),
    [searchParams],
  );

  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirm = String(form.get("confirm") ?? "");

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    const parsed = resetPasswordSchema.safeParse({ token, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details");
      return;
    }

    setPending(true);
    try {
      await api.post<{ reset: boolean }>(
        "/api/college/auth/reset-password",
        parsed.data,
      );
      setDone(true);
      toast.success("Password updated");
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to reset password. The link may have expired.";
      setError(message);
      toast.error(message);
    } finally {
      setPending(false);
    }
  }

  if (!token) {
    return (
      <div className="flex flex-1 flex-col gap-6">
        <h1 className="font-display text-[32px] leading-tight text-ink">
          Reset link missing
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          Open the link from your email, or request a new reset.
        </p>
        <Button
          className="h-12 w-fit rounded-xl"
          render={<Link href="/college/forgot-password" />}
          nativeButton={false}
        >
          Request a new link
        </Button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="flex flex-1 flex-col gap-6">
        <div className="grid size-14 place-items-center rounded-full bg-mint text-verdant">
          <CheckCircle2 className="size-7" />
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="font-display text-[32px] leading-tight text-ink">
            Password updated
          </h1>
          <p className="text-[15px] leading-relaxed text-body">
            You can sign in to the college dashboard with your new password.
          </p>
        </div>
        <Button
          className="h-12 w-fit rounded-xl"
          onClick={() => router.replace("/college/login")}
        >
          Go to staff login
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Link
          href="/college/login"
          className="inline-flex w-fit items-center gap-1.5 text-[13px] font-medium text-verdant hover:underline"
        >
          <ArrowLeft className="size-3.5" />
          Back to staff login
        </Link>
        <h1 className="font-display text-[32px] leading-tight text-ink sm:text-[36px]">
          Set your password
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          Use at least 8 characters with upper and lowercase letters, a number,
          and a symbol.
        </p>
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
        <div className="flex flex-col gap-2">
          <Label htmlFor="password" className="text-[14px] text-ink">
            New password
          </Label>
          <PasswordInput
            id="password"
            name="password"
            required
            autoComplete="new-password"
            className={fieldClass}
            disabled={pending}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirm" className="text-[14px] text-ink">
            Confirm password
          </Label>
          <PasswordInput
            id="confirm"
            name="confirm"
            required
            autoComplete="new-password"
            className={fieldClass}
            disabled={pending}
          />
        </div>

        {error ? (
          <p
            className="rounded-xl border border-apricot/40 bg-apricot-soft px-4 py-3 text-[13.5px] text-apricot-fg"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={pending}
          className="h-12 min-h-12 rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]"
        >
          {pending ? "Saving…" : "Save password"}
        </Button>
      </form>
    </div>
  );
}

export function CollegeResetPasswordForm() {
  return (
    <Suspense
      fallback={
        <div className="h-40 animate-pulse rounded-2xl bg-muted" aria-busy />
      }
    >
      <CollegeResetPasswordFormInner />
    </Suspense>
  );
}
