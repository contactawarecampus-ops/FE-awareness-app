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
      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 text-[13px] font-medium whitespace-nowrap text-primary-foreground shadow-[0_3px_12px_rgba(27,107,87,0.22)] transition-colors hover:bg-primary/80 sm:h-11 sm:flex-none sm:px-5 sm:text-[14px]"
    >
      {children}
      <ArrowRight className="size-3.5 shrink-0" aria-hidden />
    </Link>
  );
}

export function HeroAuthCtas() {
  const session = usePublicSessionCta();

  if (session.loading) {
    return (
      <div className="flex flex-row items-center gap-2.5">
        <div className="h-10 flex-1 animate-pulse rounded-lg bg-card/60 sm:h-11 sm:w-36 sm:flex-none" />
        <div className="h-10 flex-1 animate-pulse rounded-lg bg-card/40 sm:h-11 sm:w-28 sm:flex-none" />
      </div>
    );
  }

  if (session.kind === "student" || session.kind === "college") {
    return (
      <div className="flex flex-row items-center gap-2.5">
        <HeroPrimaryLink href={session.href}>{session.label}</HeroPrimaryLink>
      </div>
    );
  }

  return (
    <div className="flex flex-row items-center gap-2.5">
      <HeroPrimaryLink href="/login">For students</HeroPrimaryLink>
      <Button
        variant="outline"
        className="h-10 flex-1 rounded-lg bg-card/90 px-3.5 text-[13px] backdrop-blur-sm sm:h-11 sm:flex-none sm:px-5 sm:text-[14px]"
        render={<Link href="/college/login" />}
        nativeButton={false}
      >
        For colleges
      </Button>
    </div>
  );
}
