"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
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
        <Button variant="outline" className="h-12 min-h-12 w-fit rounded-xl" render={<Link href="/login" />} nativeButton={false}>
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

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
          />
        </div>

        <Button
          type="submit"
          className="h-12 min-h-12 rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]"
        >
          Send reset link
        </Button>
      </form>
    </div>
  );
}
