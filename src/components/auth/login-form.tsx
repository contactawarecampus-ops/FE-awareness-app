"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth/auth-provider";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api/client";
import type { AuthSessionResponse } from "@/lib/api/types";
import { postAuthDestination, safeNextPath } from "@/lib/auth/routing";
import { loginSchema } from "@/lib/security/validation";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setStudent } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
      const data = await api.post<AuthSessionResponse>(
        "/api/auth/session",
        parsed.data,
      );
      setStudent(data.student);
      const next =
        safeNextPath(searchParams.get("next")) ??
        postAuthDestination(data.student);
      router.replace(next);
      router.refresh();
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to sign in. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setPending(false);
    }
  }

  return (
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
          placeholder="you@democollege.edu"
          className={fieldClass}
          disabled={pending}
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="password" className="text-[14px] text-ink">
            Password
          </Label>
          <Link
            href="/forgot-password"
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
          placeholder="••••••••"
          className={fieldClass}
          disabled={pending}
        />
      </div>

      {error ? (
        <p className="rounded-xl border border-apricot/40 bg-apricot-soft px-4 py-3 text-[13.5px] text-apricot-fg" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex items-start gap-3 rounded-xl bg-privacy-soft p-4">
        <Lock className="mt-0.5 size-4 shrink-0 text-privacy-fg" />
        <p className="text-[13.5px] leading-relaxed text-privacy-fg">
          This is a private session. Sign out on shared devices when you&apos;re
          done.
        </p>
      </div>

      <Button
        type="submit"
        disabled={pending}
        className="h-12 min-h-12 rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]"
      >
        {pending ? "Signing in…" : "Log in"}
      </Button>
    </form>
  );
}
