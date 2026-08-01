"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePublicSessionCta } from "@/components/auth/use-public-session-cta";
import { Button } from "@/components/ui/button";

function HeroPrimaryLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-primary text-[15px] font-medium whitespace-nowrap text-primary-foreground shadow-[0_4px_16px_rgba(27,107,87,0.26)] transition-colors hover:bg-primary/80 sm:h-14 sm:w-auto sm:min-w-[17.5rem] sm:px-8 sm:text-[15.5px] px-5"
    >
      {children}
      <ArrowRight className="size-4 shrink-0" aria-hidden />
    </Link>
  );
}

export function HeroAuthCtas() {
  const session = usePublicSessionCta();

  if (session.loading) {
    return (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="h-12 w-full animate-pulse rounded-xl bg-card/60 sm:h-14 sm:w-56" />
        <div className="h-12 w-full animate-pulse rounded-xl bg-card/40 sm:h-14 sm:w-40" />
      </div>
    );
  }

  if (session.kind === "student" || session.kind === "college") {
    return (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <HeroPrimaryLink href={session.href}>{session.label}</HeroPrimaryLink>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <HeroPrimaryLink href="/register">
        Start with your college email
      </HeroPrimaryLink>
      <Button
        variant="outline"
        className="h-12 w-full rounded-xl bg-card/90 px-5 text-[15px] backdrop-blur-sm sm:h-14 sm:w-auto sm:px-8 sm:text-[15.5px]"
        render={<a href="#colleges" />}
        nativeButton={false}
      >
        I&apos;m a college →
      </Button>
    </div>
  );
}
