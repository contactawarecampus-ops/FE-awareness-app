"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  BookOpen,
  MessageCircle,
  User,
  Award,
  LogOut,
} from "lucide-react";
import { BrandLockup } from "@/components/brand/logo";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { useAuth } from "@/components/auth/auth-provider";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/hub", label: "Hub", icon: BookOpen },
  { href: "/certificate", label: "Cert", icon: Award },
  { href: "/ask", label: "Ask", icon: MessageCircle, dot: true },
  { href: "/profile", label: "You", icon: User },
];

const desktopNav = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: Home,
    match: "exact" as const,
  },
  {
    href: "/hub",
    label: "Awareness Hub",
    icon: BookOpen,
    match: "prefix" as const,
  },
  {
    href: "/certificate",
    label: "Certificate",
    icon: Award,
    match: "prefix" as const,
  },
  {
    href: "/resources",
    label: "Resources",
    icon: BookOpen,
    match: "prefix" as const,
  },
  {
    href: "/ask",
    label: "Ask anonymously",
    icon: MessageCircle,
    match: "prefix" as const,
    dot: true,
  },
];

function isNavActive(pathname: string, item: (typeof desktopNav)[number]) {
  if (item.match === "exact") return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function studentInitials(student: {
  initials?: string;
  firstName?: string;
  lastName?: string;
} | null): string | null {
  if (!student) return null;
  const fromApi = student.initials?.trim();
  if (fromApi) return fromApi;
  const derived =
    `${student.firstName?.[0] ?? ""}${student.lastName?.[0] ?? ""}`.toUpperCase();
  return derived || null;
}

export function StudentShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { student, logout } = useAuth();
  const firstName = student?.firstName?.trim() || null;
  const initials = studentInitials(student);

  async function onLogout() {
    await logout();
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-dvh bg-canvas max-lg:h-dvh max-lg:flex-col max-lg:overflow-hidden">
      <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col gap-5 overflow-y-auto border-r border-border bg-card p-4 lg:flex xl:w-60">
        <BrandLockup size="sm" />
        <nav className="flex flex-col gap-1">
          {desktopNav.map((item) => {
            const active = isNavActive(pathname, item);
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center justify-between rounded-[10px] px-3 py-2.5 text-[13px] font-medium",
                  active ? "bg-mint text-deep" : "text-body hover:bg-muted",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="size-4 shrink-0" />
                  {item.label}
                </span>
                {item.dot && (
                  <span className="size-1.5 rounded-full bg-privacy" />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="rounded-[13px] bg-privacy-soft p-3.5">
          <div className="mb-2">
            <PrivacyChip label="Private to you" />
          </div>
          <p className="text-[11px] leading-relaxed text-privacy-fg/80">
            Your College sees your course completion status. Not your answers,
            nor your questions.
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-2">
          <Link
            href="/profile"
            className="flex min-h-11 items-center gap-2.5 rounded-[10px] px-3 text-[13px] font-medium text-body hover:bg-muted"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mint text-xs font-semibold text-verdant">
              {initials ?? <User className="size-4" aria-hidden />}
            </span>
            <span className="min-w-0 truncate">{firstName ?? "Profile"}</span>
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="flex min-h-11 items-center gap-2 rounded-[10px] px-3 text-[13px] font-medium text-body hover:bg-muted"
          >
            <LogOut className="size-4" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col max-lg:min-h-0 max-lg:overflow-y-auto max-lg:overscroll-y-contain">
        <div className="flex items-center justify-between gap-3 px-4 pb-1 pt-4 sm:px-6 lg:hidden">
          <div className="min-w-0">
            <BrandLockup size="sm" className="mb-1" />
            <p className="text-[17px] font-semibold text-ink">
              Hi, {firstName ?? "there"}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/profile"
              aria-label="Open profile"
              className="grid size-10 place-items-center rounded-full bg-mint text-sm font-semibold text-verdant"
            >
              {initials ?? <User className="size-5" aria-hidden />}
            </Link>
          </div>
        </div>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-4 sm:px-6 lg:px-8 lg:py-7">
          {children}
        </main>
      </div>

      <nav className="z-40 shrink-0 border-t border-border bg-card px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 lg:hidden">
        <div className="mx-auto flex max-w-lg justify-between">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="relative flex min-h-12 flex-1 flex-col items-center justify-center gap-1"
              >
                <Icon
                  className={cn(
                    "size-5",
                    active ? "text-verdant" : "text-[#9BA3AC]",
                  )}
                />
                <span
                  className={cn(
                    "text-[10.5px]",
                    active
                      ? "font-semibold text-verdant"
                      : "font-medium text-[#9BA3AC]",
                  )}
                >
                  {tab.label}
                </span>
                {tab.dot && (
                  <span className="absolute right-[28%] top-1.5 size-1.5 rounded-full bg-privacy" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
