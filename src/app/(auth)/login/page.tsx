import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { SanitizeLoginNext } from "@/components/auth/sanitize-login-next";

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in to continue your AwareCampus course privately.",
};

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

      <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-muted" />}>
        <SanitizeLoginNext mode="student" />
        <LoginForm />
      </Suspense>

      <p className="text-center text-[15px] text-body">
        New here?{" "}
        <Link href="/register" className="font-medium text-verdant hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
