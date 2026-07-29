"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { COLLEGE_NAME } from "@/lib/data";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

const COLLEGE_DOMAIN = "democollege.edu";

function passwordStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const recognised = email.toLowerCase().endsWith(`@${COLLEGE_DOMAIN}`);
  const strength = useMemo(() => passwordStrength(password), [password]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!accepted || strength < 2) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        <h1 className="font-display text-[28px] text-ink">Account created.</h1>
        <p className="text-[15px] text-body">
          One more step — read the privacy contract before you start.
        </p>
        <Button className="h-12 min-h-12 rounded-xl px-6 text-[15px]" render={<Link href="/onboarding/privacy" />} nativeButton={false}>
            Continue
            <ArrowRight data-icon="inline-end" />
          </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-[32px] leading-tight text-ink sm:text-[36px]">
          Create your account
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          Free through {COLLEGE_NAME}. Use your college email to get started.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
          />
        </div>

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
            placeholder={`you@${COLLEGE_DOMAIN}`}
            className={fieldClass}
          />
          {email.length > 0 && (
            <p
              className={cn(
                "text-[13px]",
                recognised ? "text-verdant" : "text-apricot-fg",
              )}
            >
              {recognised
                ? `✓ Recognised — ${COLLEGE_NAME}`
                : `Use your @${COLLEGE_DOMAIN} address to join the pilot.`}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password" className="text-[14px] text-ink">
            Password
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
            className={fieldClass}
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
                      ? strength <= 1
                        ? "bg-apricot"
                        : strength === 2
                          ? "bg-apricot"
                          : "bg-verdant"
                      : "bg-border",
                )}
              />
            ))}
          </div>
          {password.length > 0 && (
            <p className="text-[13px] text-subtle">
              {strength <= 1 && "Too weak — add numbers or symbols."}
              {strength === 2 && "Fair — almost there."}
              {strength >= 3 && "Strong enough."}
            </p>
          )}
        </div>

        <div className="flex items-start gap-3">
          <Checkbox
            id="privacy"
            checked={accepted}
            onCheckedChange={(v) => setAccepted(v === true)}
            className="mt-1 size-5"
          />
          <Label
            htmlFor="privacy"
            className="text-[14px] leading-relaxed font-normal text-body"
          >
            I&apos;ve read the{" "}
            <Link href="/privacy" className="font-medium text-verdant hover:underline">
              privacy page
            </Link>{" "}
            and understand what my college can and cannot see.
          </Label>
        </div>

        <Button
          type="submit"
          disabled={!accepted || strength < 2 || !recognised}
          className="h-12 min-h-12 rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]"
        >
          Create account
        </Button>
      </form>

      <p className="text-center text-[15px] text-body">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-verdant hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
