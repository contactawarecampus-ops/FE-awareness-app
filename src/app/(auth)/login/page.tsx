import type { Metadata } from "next";
import Link from "next/link";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in to continue your AwareCampus course privately.",
};

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

export default function LoginPage() {
  return (
    <div className="flex flex-1 flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-[32px] leading-tight text-ink sm:text-[36px]">
          Welcome back, quietly.
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          Pick up where you left off. Your college only sees that you finished —
          never what you asked.
        </p>
      </div>

      <form className="flex flex-col gap-5" action="/learn">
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
          <Input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="••••••••"
            className={fieldClass}
          />
        </div>

        <div className="flex items-start gap-3 rounded-xl bg-privacy-soft p-4">
          <Lock className="mt-0.5 size-4 shrink-0 text-privacy-fg" />
          <p className="text-[13.5px] leading-relaxed text-privacy-fg">
            This is a private session. Sign out on shared devices when you&apos;re
            done.
          </p>
        </div>

        <Button
          type="submit"
          className="h-12 min-h-12 rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]"
        >
          Log in
        </Button>
      </form>

      <p className="text-center text-[15px] text-body">
        New here?{" "}
        <Link href="/register" className="font-medium text-verdant hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
