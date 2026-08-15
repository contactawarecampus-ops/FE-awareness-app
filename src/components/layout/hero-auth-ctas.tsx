"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePublicSessionCta } from "@/components/auth/use-public-session-cta";
import { Button } from "@/components/ui/button";

/** Homepage hero: college CTA primary, student secondary — stacked full-width on mobile. */
export function HeroAuthCtas() {
  const session = usePublicSessionCta();

  if (session.loading) {
    return (
      <div className="mt-1 flex w-full flex-col gap-3 sm:flex-row sm:gap-4">
        <div className="h-12 w-full animate-pulse rounded-lg bg-card/60 sm:h-12 sm:w-44" />
        <div className="h-12 w-full animate-pulse rounded-lg bg-card/40 sm:h-12 sm:w-36" />
      </div>
    );
  }

  if (session.kind === "student" || session.kind === "college") {
    return (
      <div className="mt-1 flex w-full flex-col gap-3 sm:flex-row">
        <Link
          href={session.href}
          className="inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-6 text-base font-medium text-primary-foreground shadow-[0_3px_12px_rgba(27,107,87,0.22)] transition-colors hover:bg-primary/80 sm:w-auto"
        >
          {session.label}
          <ArrowRight className="size-4 shrink-0" aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-1 flex w-full flex-col gap-3 sm:flex-row sm:gap-4">
      <Link
        href="/contact"
        className="inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-6 text-base font-medium text-primary-foreground shadow-[0_3px_12px_rgba(27,107,87,0.22)] transition-colors hover:bg-primary/80 sm:w-auto"
      >
        Request a free pilot
        <ArrowRight className="size-4 shrink-0" aria-hidden />
      </Link>
      <Button
        variant="outline"
        className="min-h-12 w-full rounded-lg bg-card/90 px-6 text-base backdrop-blur-sm sm:w-auto"
        render={<Link href="/students" />}
        nativeButton={false}
      >
        I&apos;m a student →
      </Button>
    </div>
  );
}
