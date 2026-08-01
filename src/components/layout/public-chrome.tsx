"use client";

import { useState, type ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Globe, ChevronDown } from "lucide-react";
import { usePublicSessionCta } from "@/components/auth/use-public-session-cta";
import { BrandLockup } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { scrollToHash } from "@/components/layout/hash-scroll";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const nav = [
  { href: "/#students", label: "For students" },
  { href: "/#colleges", label: "For colleges" },
  { href: "/about", label: "Our content" },
  { href: "/privacy", label: "Privacy" },
];

const languages = [
  { code: "en", label: "English", native: "English" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
] as const;

function LanguageMenu({ className }: { className?: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={
          className ??
          "inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-2 text-[12.5px] font-medium text-body transition-colors hover:bg-mint/60 hover:text-ink"
        }
        aria-label="Language"
      >
        <Globe className="size-3.5 shrink-0" />
        <span>EN</span>
        <ChevronDown className="size-3.5 opacity-60" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[11.5rem]">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center justify-between gap-2">
            <span>Language</span>
            <span className="rounded-full bg-privacy-soft px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-privacy-fg">
              Soon
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {languages.map((lang) => (
            <DropdownMenuItem
              key={lang.code}
              disabled
              className="justify-between gap-3 opacity-100 data-disabled:opacity-100"
            >
              <span className="flex flex-col gap-0.5">
                <span className="text-[13px] text-ink">{lang.label}</span>
                <span
                  className={
                    lang.code === "en"
                      ? "text-[11px] text-subtle"
                      : "font-kannada text-[11px] text-subtle"
                  }
                >
                  {lang.native}
                </span>
              </span>
              {lang.code === "en" ? (
                <span className="text-[10px] font-medium text-verdant">Current</span>
              ) : (
                <span className="text-[10px] font-medium text-subtle">Coming soon</span>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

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
    hash != null &&
    (hrefStr === `/#${hash}` || hrefStr === `#${hash}`);

  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        if (!isHomeHash || !hash) {
          onNavigate?.();
          return;
        }

        // Already on home — smooth-scroll without a full navigation glitch
        if (pathname === "/") {
          e.preventDefault();
          window.history.pushState(null, "", `/#${hash}`);
          scrollToHash(hash);
          onNavigate?.();
          return;
        }

        // Coming from another page — let Next route, HashScrollOnLoad finishes the scroll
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
  const session = usePublicSessionCta();
  const signedIn =
    !session.loading &&
    (session.kind === "student" || session.kind === "college");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-[4.75rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <BrandLockup size="md" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <SmoothNavLink
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-body transition-colors hover:text-ink"
            >
              {item.label}
            </SmoothNavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <LanguageMenu />
          </div>
          {session.loading ? (
            <div className="hidden h-9 w-28 animate-pulse rounded-lg bg-muted/60 sm:block" />
          ) : signedIn ? (
            <Button
              className="hidden sm:inline-flex"
              render={<Link href={session.href} />}
              nativeButton={false}
            >
              {session.label}
            </Button>
          ) : (
            <>
              <Button
                variant="ghost"
                className="hidden sm:inline-flex"
                render={<Link href="/login" />}
                nativeButton={false}
              >
                Log in
              </Button>
              <Button
                className="hidden sm:inline-flex"
                render={<Link href="/register" />}
                nativeButton={false}
              >
                Start learning
              </Button>
            </>
          )}

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger className="inline-flex size-11 items-center justify-center rounded-xl border border-border md:hidden">
              <Menu className="size-5" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetHeader>
                <SheetTitle>
                  <BrandLockup size="sm" />
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-1 px-2">
                {nav.map((item) => (
                  <SmoothNavLink
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-3 py-3 text-[15px] font-medium text-ink hover:bg-mint"
                    onNavigate={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </SmoothNavLink>
                ))}
                <div className="mt-2 border-t border-border px-1 pt-3">
                  <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-subtle">
                    Language · Coming soon
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {languages.map((lang) => (
                      <div
                        key={lang.code}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[14px] text-ink/70"
                      >
                        <span>
                          {lang.label}
                          <span className="ml-1.5 text-[12px] text-subtle">
                            {lang.native !== lang.label ? lang.native : null}
                          </span>
                        </span>
                        <span className="text-[11px] text-subtle">
                          {lang.code === "en" ? "Current" : "Soon"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                {session.loading ? (
                  <div className="mt-3 h-11 animate-pulse rounded-xl bg-muted/60" />
                ) : signedIn ? (
                  <Button
                    className="mt-3"
                    render={<Link href={session.href} />}
                    nativeButton={false}
                    onClick={() => setMenuOpen(false)}
                  >
                    {session.label}
                  </Button>
                ) : (
                  <>
                    <SheetClose
                      render={
                        <Link
                          href="/login"
                          className="rounded-xl px-3 py-3 text-[15px] font-medium text-ink hover:bg-mint"
                        />
                      }
                    >
                      Log in
                    </SheetClose>
                    <Button
                      className="mt-3"
                      render={<Link href="/register" />}
                      nativeButton={false}
                      onClick={() => setMenuOpen(false)}
                    >
                      Start learning
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-xs">
            <BrandLockup size="sm" />
            <p className="mt-3 text-[12.5px] leading-relaxed text-subtle">
              Learn. Understand. Choose wisely.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-14">
            <FooterCol
              title="Product"
              links={[
                ["For students", "/#students"],
                ["For colleges", "/#colleges"],
                ["Verify a certificate", "/verify/AC-2026-000001"],
              ]}
            />
            <FooterCol
              title="Trust"
              links={[
                ["Privacy", "/privacy"],
                ["Terms", "/privacy"],
                ["Medical disclaimer", "/about"],
              ]}
            />
            <FooterCol
              title="Company"
              links={[
                ["About", "/about"],
                ["Contact", "/contact"],
                ["Content review board", "/about"],
              ]}
            />
          </div>
        </div>
        <div className="flex gap-3 rounded-[11px] bg-apricot-soft p-4">
          <span className="mt-0.5 text-apricot-fg">ⓘ</span>
          <p className="text-[11.5px] leading-relaxed text-apricot-fg">
            AwareCampus is educational. It does not diagnose conditions, provide
            treatment, or replace a qualified clinician. HIV-related statistics
            and all educational content are pending review by qualified
            public-health professionals before public launch.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[11.5px] font-semibold text-ink">{title}</span>
      {links.map(([label, href]) => (
        <SmoothNavLink
          key={href + label}
          href={href}
          className="text-[12.5px] text-subtle hover:text-verdant"
        >
          {label}
        </SmoothNavLink>
      ))}
    </div>
  );
}
