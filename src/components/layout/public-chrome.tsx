"use client";

import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { usePublicSessionCta } from "@/components/auth/use-public-session-cta";
import { BrandLockup } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { scrollToHash } from "@/components/layout/hash-scroll";
import { LanguageMenu } from "@/components/layout/language-menu";
import {
  CONTACT_MAILTO,
  INSTAGRAM_URL,
  LINKEDIN_URL,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type NavKind = "guest" | "student" | "college";

function publicNav(kind: NavKind) {
  const start = [
    { href: "/about", label: "About" },
    { href: "/#how-it-works", label: "How it works" },
  ];
  if (kind === "guest") {
    return [
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#colleges", label: "Built for Colleges" },
      { href: "/privacy", label: "Privacy" },
    ];
  }
  return [
    ...start,
    {
      href: kind === "college" ? "/college/programmes" : "/hub",
      label: "Programmes",
    },
    { href: "/privacy", label: "Privacy" },
  ];
}

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/for-colleges", label: "For Colleges" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
];

function SmoothNavLink({
  href,
  className,
  children,
  onNavigate,
  ...props
}: ComponentProps<typeof Link> & { onNavigate?: () => void }) {
  const pathname = usePathname();
  const hrefStr = typeof href === "string" ? href : href.pathname ?? "";
  const hashIndex = hrefStr.indexOf("#");
  const hash = hashIndex >= 0 ? hrefStr.slice(hashIndex + 1) : null;
  const isHomeHash =
    hash != null && (hrefStr === `/#${hash}` || hrefStr === `#${hash}`);

  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        if (!isHomeHash || !hash) {
          onNavigate?.();
          return;
        }

        if (pathname === "/") {
          e.preventDefault();
          window.history.pushState(null, "", `/#${hash}`);
          scrollToHash(hash);
          onNavigate?.();
          return;
        }

        onNavigate?.();
      }}
      {...props}
    >
      {children}
    </Link>
  );
}

export function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const session = usePublicSessionCta();
  const signedIn =
    !session.loading &&
    (session.kind === "student" || session.kind === "college");
  const nav = publicNav(
    session.loading || session.kind === "guest" ? "guest" : session.kind,
  );
  const onHome = pathname === "/";
  const light = onHome && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors",
        light
          ? "border-transparent bg-transparent"
          : "border-border bg-white/90 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <BrandLockup size="sm" theme={light ? "college" : "default"} />

        <nav
          className={cn(
            "hidden items-center gap-7 text-sm font-medium md:flex",
            light ? "text-white/90" : "text-body",
          )}
        >
          {nav.map((item) => (
            <SmoothNavLink
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors",
                light ? "hover:text-white" : "hover:text-ink",
              )}
            >
              {item.label}
            </SmoothNavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageMenu
            className={cn(
              "hidden md:inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium transition-colors",
              light
                ? "text-white/90 hover:bg-white/10 hover:text-white"
                : "text-body hover:bg-mint/60 hover:text-ink",
            )}
          />
          {session.loading ? (
            <div
              className={cn(
                "hidden h-9 w-20 animate-pulse rounded-full md:block",
                light ? "bg-white/20" : "bg-muted/60",
              )}
            />
          ) : signedIn ? (
            <Button
              className={cn(
                "hidden rounded-full md:inline-flex",
                light &&
                  "border-transparent bg-white text-deep hover:bg-white/90",
              )}
              render={<Link href={session.href} />}
              nativeButton={false}
            >
              {session.label}
            </Button>
          ) : (
            <Button
              className={cn(
                "hidden rounded-full md:inline-flex",
                light
                  ? "border-transparent bg-white text-deep hover:bg-white/90"
                  : undefined,
              )}
              render={<Link href="/login" />}
              nativeButton={false}
            >
              Sign in
            </Button>
          )}

          <button
            type="button"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden",
              light ? "text-white" : "text-ink",
            )}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <div className="relative flex h-3.5 w-5 flex-col justify-between">
              <span
                className={cn(
                  "block h-0.5 w-full origin-center transition",
                  light ? "bg-white" : "bg-ink",
                  menuOpen && "translate-y-[6px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-full transition",
                  light ? "bg-white" : "bg-ink",
                  menuOpen && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-full origin-center transition",
                  light ? "bg-white" : "bg-ink",
                  menuOpen && "-translate-y-[6px] -rotate-45",
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav className="border-t border-border bg-canvas px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-1 text-sm font-medium">
            {nav.map((item) => (
              <li key={item.href}>
                <SmoothNavLink
                  href={item.href}
                  className="block py-2 text-ink"
                  onNavigate={() => setMenuOpen(false)}
                >
                  {item.label}
                </SmoothNavLink>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
            <LanguageMenu className="inline-flex w-fit items-center gap-1.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-body transition-colors hover:bg-mint/60 hover:text-ink" />
            {session.loading ? (
              <div className="h-11 animate-pulse rounded-xl bg-muted/60" />
            ) : signedIn ? (
              <Button
                render={<Link href={session.href} />}
                nativeButton={false}
                onClick={() => setMenuOpen(false)}
              >
                {session.label}
              </Button>
            ) : (
              <Button
                className="rounded-full"
                render={<Link href="/login" />}
                nativeButton={false}
                onClick={() => setMenuOpen(false)}
              >
                Sign in
              </Button>
            )}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">
          Stay Connected
          <span className="mt-2 block h-1 w-16 rounded-full bg-verdant" aria-hidden />
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-body">
          Together, let&apos;s build awareness for a safer tomorrow.
        </p>

        <div className="mt-6 flex items-center gap-3">
          <SocialLink href={LINKEDIN_URL} label="AwareCampus on LinkedIn">
            <LinkedInIcon />
          </SocialLink>
          <SocialLink href={INSTAGRAM_URL} label="AwareCampus on Instagram">
            <InstagramIcon />
          </SocialLink>
          <SocialLink href={CONTACT_MAILTO} label="Email AwareCampus">
            <Mail className="size-4" />
          </SocialLink>
        </div>
      </div>

      <div className="mx-auto flex max-w-5xl flex-col gap-8 border-t border-border px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <BrandLockup size="sm" />
          <p className="mt-3 font-display text-sm font-bold text-ink">
            Beyond the Classroom.
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-subtle">
            Student wellbeing · Awareness · Safety · Education
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm font-medium">
          {footerLinks.map((item) => (
            <SmoothNavLink
              key={`${item.href}-${item.label}`}
              href={item.href}
              className="text-body transition-colors hover:text-ink"
            >
              {item.label}
            </SmoothNavLink>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-5 sm:px-8">
          <p className="text-xs text-subtle">
            © {new Date().getFullYear()} AwareCampus. All rights reserved.
          </p>
          <p className="max-w-2xl text-[11px] leading-relaxed text-subtle">
            AwareCampus is educational. It does not diagnose conditions, provide
            treatment, or replace a qualified clinician.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="grid size-11 place-items-center rounded-full border border-border bg-white text-verdant transition-colors hover:border-verdant/40 hover:bg-mint"
    >
      {children}
    </a>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
