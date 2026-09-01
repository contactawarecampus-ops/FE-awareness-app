"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Lock,
  Shield,
} from "lucide-react";
import { usePublicSessionCta } from "@/components/auth/use-public-session-cta";
import { cn } from "@/lib/utils";

export function Hero() {
  const session = usePublicSessionCta();
  const signedIn =
    !session.loading &&
    (session.kind === "student" || session.kind === "college");

  return (
    <section className="relative -mt-18 flex min-h-[950px] flex-col overflow-hidden bg-deep pt-16 text-white sm:min-h-dvh">
      {/* Responsive background images */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat sm:hidden"
        style={{
          backgroundImage: "url('/assets/bg-hero-mobile.png')",
        }}
      />
      <div
        className="absolute inset-0 hidden bg-cover bg-center bg-no-repeat sm:block"
        style={{
          backgroundImage: "url('/assets/bg-hero-desktop.jpeg')",
        }}
      />

      {/* Background overlay */}
      <div className="absolute inset-0 bg-deep/35" />

      {/* Hero content */}
      <div className="relative mx-auto w-full max-w-4xl px-5 pb-14 pt-14 text-center sm:px-8 sm:pt-16">
        <p className="animate-fade-up inline-flex rounded-full border border-white/35 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
          Beyond the classroom
        </p>

        {session.loading ? (
          <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-4">
            <div className="h-12 w-full max-w-lg animate-pulse rounded-xl bg-white/10" />
            <div className="h-12 w-full max-w-md animate-pulse rounded-xl bg-white/10" />
            <div className="h-16 w-full max-w-xl animate-pulse rounded-xl bg-white/10" />
          </div>
        ) : signedIn ? (
          <SignedInCopy kind={session.kind} />
        ) : (
          <GuestCopy />
        )}

        <div className="animate-fade-in delay-2 mx-auto mt-10 max-w-3xl">
          {session.loading ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-36 animate-pulse rounded-2xl bg-white/10" />
              <div className="h-36 animate-pulse rounded-2xl bg-white/10" />
            </div>
          ) : signedIn ? (
            <WelcomeCard
              href={session.href}
              label={
                session.kind === "college"
                  ? "Go to College Dashboard"
                  : "Go to Student Dashboard"
              }
            />
          ) : (
            <RoleCards />
          )}
        </div>
      </div>

      {/* Privacy bar pinned to bottom */}
      <div className="relative mt-auto border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-5 py-5 sm:flex-row sm:justify-between sm:px-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/25 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur-sm">
            <Lock className="size-3.5 shrink-0" aria-hidden />
            Privacy Comes First.
          </p>

          <p className="inline-flex items-center gap-2 rounded-full bg-white/25 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur-sm">
            <Shield className="size-3.5 shrink-0" aria-hidden />
            Designed to protect every student&apos;s privacy.
          </p>

          <span className="inline-flex rounded-full bg-white/25 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur-sm">
            100% Private &amp; Anonymous.
          </span>
        </div>
      </div>
    </section>
  );
}

function GuestCopy() {
  return (
    <>
      <h1 className="animate-fade-up delay-1 mx-auto mt-7 max-w-3xl font-display text-[2.15rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-[3.4rem]">
        Building <span className="text-[#8FCDB8]">healthier</span>,{" "}
        <span className="text-[#7EB8F7]">safer</span>, and more{" "}
        <span className="text-[#C4B5FD]">aware</span> campuses.
      </h1>
      <p className="animate-fade-up delay-2 mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">
        AwareCampus helps colleges run meaningful awareness programs while
        giving students a private, simple way to learn and grow.
      </p>
    </>
  );
}

function SignedInCopy({ kind }: { kind: "student" | "college" }) {
  return (
    <>
      <h1 className="animate-fade-up delay-1 mx-auto mt-7 max-w-3xl font-display text-[2.15rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
        Welcome back 👋
      </h1>
      <p className="animate-fade-up delay-2 mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">
        {kind === "college"
          ? "Build a healthier, more aware campus."
          : "Continue your journey beyond the classroom."}
      </p>
    </>
  );
}

function RoleCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <RoleCard
        href="/login"
        title="I’m a Student"
        body="Join programs, learn at your own pace, and grow beyond your degree."
        icon={GraduationCap}
        tone="student"
      />
      <RoleCard
        href="/college/login"
        title="I’m College Staff"
        body="Create programs, engage students, and track campus impact with insights."
        icon={Building2}
        tone="college"
      />
    </div>
  );
}

function RoleCard({
  href,
  title,
  body,
  icon: Icon,
  tone,
}: {
  href: string;
  title: string;
  body: string;
  icon: typeof GraduationCap;
  tone: "student" | "college";
}) {
  const student = tone === "student";
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-2xl bg-white p-5 text-left shadow-[0_18px_40px_rgba(0,0,0,0.18)] transition-transform hover:scale-[1.01]"
    >
      <span
        className={cn(
          "grid size-12 shrink-0 place-items-center rounded-full",
          student ? "bg-mint text-verdant" : "bg-privacy-soft text-privacy",
        )}
      >
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block font-display text-[16px] font-bold",
            student ? "text-verdant" : "text-privacy",
          )}
        >
          {title}
        </span>
        <span className="mt-1 block text-[13px] leading-snug text-body">
          {body}
        </span>
      </span>
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-full text-white transition-transform group-hover:translate-x-0.5",
          student ? "bg-deep" : "bg-privacy",
        )}
        aria-hidden
      >
        <ArrowRight className="size-4" />
      </span>
    </Link>
  );
}

function WelcomeCard({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group mx-auto flex max-w-lg items-center gap-4 rounded-2xl bg-white p-5 text-left shadow-[0_18px_40px_rgba(0,0,0,0.18)] transition-transform hover:scale-[1.01]"
    >
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[16px] font-bold text-verdant">
          Continue where you left off.
        </span>
        <span className="mt-1 block text-[13px] leading-snug text-body">
          {label}
        </span>
      </span>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-deep text-white transition-transform group-hover:translate-x-0.5">
        <ArrowRight className="size-4" aria-hidden />
      </span>
    </Link>
  );
}
