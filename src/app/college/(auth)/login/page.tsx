import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SanitizeLoginNext } from "@/components/auth/sanitize-login-next";
import { CollegeLoginForm } from "@/components/college/college-login-form";

export const metadata: Metadata = {
  title: "College staff login",
  description: "Sign in to your AwareCampus college dashboard.",
};

export default function CollegeLoginPage() {
  return (
    <div className="flex flex-1 flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-[32px] leading-tight text-ink sm:text-[36px]">
          College staff login
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          Access your aggregate dashboard. Student answers and questions stay
          private.
        </p>
      </div>

      <Suspense
        fallback={<div className="h-40 animate-pulse rounded-xl bg-muted" />}
      >
        <SanitizeLoginNext mode="college" />
        <CollegeLoginForm />
      </Suspense>

      <p className="text-center text-[15px] text-body">
        Need a pilot?{" "}
        <Link
          href="/for-colleges"
          className="font-medium text-verdant hover:underline"
        >
          Register your college
        </Link>
      </p>
    </div>
  );
}
