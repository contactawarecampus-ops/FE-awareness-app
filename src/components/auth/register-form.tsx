"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth/auth-provider";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api/client";
import type { AuthSessionResponse } from "@/lib/api/types";
import { postAuthDestination } from "@/lib/auth/routing";
import { registerSchema } from "@/lib/security/validation";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

const passwordRules = [
  {
    id: "length",
    label: "At least 8 characters",
    test: (p: string) => p.length >= 8,
  },
  {
    id: "case",
    label: "Upper and lowercase letters",
    test: (p: string) => /[A-Z]/.test(p) && /[a-z]/.test(p),
  },
  {
    id: "number",
    label: "At least one number",
    test: (p: string) => /\d/.test(p),
  },
  {
    id: "symbol",
    label: "At least one symbol (!@#$%…)",
    test: (p: string) => /[^A-Za-z0-9]/.test(p),
  },
] as const;

function passwordStrength(password: string) {
  return passwordRules.filter((rule) => rule.test(password)).length;
}

export function RegisterForm() {
  const router = useRouter();
  const { setStudent } = useAuth();
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const strength = useMemo(() => passwordStrength(password), [password]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.currentTarget);
    const parsed = registerSchema.safeParse({
      fullName: form.get("name"),
      email: form.get("email"),
      password: form.get("password"),
      privacyAccepted: accepted ? true : false,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details");
      return;
    }

    setPending(true);
    try {
      const data = await api.post<AuthSessionResponse>(
        "/api/auth/register",
        parsed.data,
      );
      setStudent(data.student);
      toast.success("Account created");
      router.replace(postAuthDestination(data.student));
      router.refresh();
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to create your account. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="name" className="text-[14px] text-ink">
          Full name
        </Label>
        <Input
          id="name"
          name="name"
          required
          autoComplete="name"
          placeholder="Ananya Rao"
          className={fieldClass}
          disabled={pending}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email" className="text-[14px] text-ink">
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@gmail.com"
          className={fieldClass}
          disabled={pending}
        />
        <p className="text-[13px] text-body">
          Any email works. Your college can link you later when they upload their
          student list.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password" className="text-[14px] text-ink">
          Password
        </Label>
        <PasswordInput
          id="password"
          name="password"
          required
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a strong password"
          className={fieldClass}
          aria-describedby="password-requirements"
          disabled={pending}
        />
        <div className="flex gap-1.5 pt-1">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors",
                password.length === 0
                  ? "bg-border"
                  : i < strength
                    ? strength < 4
                      ? "bg-apricot"
                      : "bg-verdant"
                    : "bg-border",
              )}
            />
          ))}
        </div>
        <ul
          id="password-requirements"
          className="mt-1 flex flex-col gap-1.5"
          aria-label="Password requirements"
        >
          {passwordRules.map((rule) => {
            const met = rule.test(password);
            return (
              <li
                key={rule.id}
                className={cn(
                  "flex items-center gap-2 text-[13px] transition-colors",
                  met ? "text-verdant" : "text-subtle",
                )}
              >
                <span
                  className={cn(
                    "grid size-4 shrink-0 place-items-center rounded-full border",
                    met
                      ? "border-verdant bg-verdant text-white"
                      : "border-border bg-card",
                  )}
                  aria-hidden
                >
                  {met ? <Check className="size-2.5" strokeWidth={3} /> : null}
                </span>
                <span>
                  {rule.label}
                  <span className="sr-only">
                    {met ? " — met" : " — not met yet"}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="privacy"
          checked={accepted}
          onCheckedChange={(v) => setAccepted(v === true)}
          className="mt-0.5 size-5 shrink-0"
          disabled={pending}
        />
        <label
          htmlFor="privacy"
          className="text-[14px] leading-relaxed font-normal text-body"
        >
          I&apos;ve read the{" "}
          <Link href="/privacy" className="font-medium text-verdant hover:underline">
            privacy page
          </Link>{" "}
          and understand what my college can and cannot see.
        </label>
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
        disabled={pending || !accepted || strength < 4}
        className="h-12 min-h-12 rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]"
      >
        {pending ? "Creating account…" : "Create account"}
        {!pending ? <ArrowRight data-icon="inline-end" /> : null}
      </Button>
    </form>
  );
}
