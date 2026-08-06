"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { LoginSuccessOverlay } from "@/components/auth/login-success-overlay";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api/client";
import type { CollegeAuthSessionResponse } from "@/lib/api/types";
import { safeCollegeNextPath } from "@/lib/auth/routing";
import { loginSchema } from "@/lib/security/validation";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

export function CollegeLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    firstName: string;
    next: string;
  } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.currentTarget);
    const parsed = loginSchema.safeParse({
      email: form.get("email"),
      password: form.get("password"),
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details");
      return;
    }

    setPending(true);
    try {
      const data = await api.post<CollegeAuthSessionResponse>(
        "/api/college/auth/session",
        parsed.data,
      );
      const next = safeCollegeNextPath(searchParams.get("next")) ?? "/college";
      setSuccess({ firstName: data.staff.firstName, next });
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to sign in. Please try again.";
      setError(message);
      toast.error(message);
      setPending(false);
    }
  }

  function finishLogin() {
    if (!success) return;
    router.replace(success.next);
    router.refresh();
  }

  return (
    <>
      <LoginSuccessOverlay
        open={Boolean(success)}
        firstName={success?.firstName}
        message="Opening your dashboard…"
        onComplete={finishLogin}
      />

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
            disabled={pending || Boolean(success)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="password" className="text-[14px] text-ink">
              Password
            </Label>
            <Link
              href="/college/forgot-password"
              className="text-[13px] font-medium text-verdant hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="password"
            name="password"
            required
            autoComplete="current-password"
            className={fieldClass}
            disabled={pending || Boolean(success)}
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
          disabled={pending || Boolean(success)}
        >
          {pending || success ? "Signing in…" : "Sign in to dashboard"}
        </Button>
      </form>
    </>
  );
}
