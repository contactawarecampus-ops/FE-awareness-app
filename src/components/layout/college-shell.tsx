"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  FileText,
  Lock,
  LogOut,
  Mail,
  Menu,
  Monitor,
  Users,
  LayoutDashboard,
} from "lucide-react";
import { BrandLockup } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { api } from "@/lib/api/client";
import type { PublicCollegeStaff } from "@/lib/api/types";
import { cn } from "@/lib/utils";

const links = [
  { href: "/college", label: "Overview", icon: LayoutDashboard },
  { href: "/college/students", label: "Students", icon: Users },
  { href: "/college/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/college/programmes", label: "Programmes", icon: BookOpen },
  { href: "/college/reports", label: "Reports", icon: FileText },
  { href: "/college/invitations", label: "Invitations", icon: Mail },
];

function NavLinks({
  pathname,
  onNavigate,
  className,
}: {
  pathname: string;
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <nav className={cn("flex flex-col gap-0.5", className)}>
      {links.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/college"
            ? pathname === "/college"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[13px]",
              active
                ? "bg-white/10 font-semibold text-white"
                : "font-medium text-white/65 hover:bg-white/5",
            )}
          >
            <Icon className="size-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function CollegeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [staff, setStaff] = useState<PublicCollegeStaff | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopPrefOpen, setDesktopPrefOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await api.get<{ staff: PublicCollegeStaff }>(
          "/api/college/auth/session",
        );
        if (!cancelled) setStaff(data.staff);
      } catch {
        if (!cancelled) {
          router.replace("/college/login");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");

    const sync = () => {
      // Show on every phone-sized open — no session/local remember.
      setDesktopPrefOpen(mq.matches);
    };

    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  function dismissDesktopPref() {
    setDesktopPrefOpen(false);
  }

  async function logout() {
    try {
      await api.delete("/api/college/auth/session");
    } catch {
      /* still leave */
    }
    router.replace("/college/login");
    router.refresh();
  }

  const displayName = staff
    ? `${staff.firstName} ${staff.lastName}`.trim()
    : "College admin";
  const initials = staff?.initials ?? "CA";

  return (
    <div className="flex min-h-dvh bg-canvas max-md:h-dvh max-md:overflow-hidden">
      <aside className="sticky top-0 hidden h-dvh w-[220px] shrink-0 flex-col gap-5 bg-ink p-4 text-white md:flex">
        <div>
          <div className="flex w-full items-center overflow-hidden rounded-xl bg-white px-2.5 py-2">
            <BrandLockup
              size="md"
              theme="college"
              className="min-w-0 max-w-full"
            />
          </div>
          <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.13em] text-[#8FCDB8]">
            College
          </p>
          {staff?.college?.name ? (
            <p className="mt-1 truncate text-[11px] text-white/55">
              {staff.college.name}
            </p>
          ) : null}
        </div>
        <NavLinks pathname={pathname} />
        <div className="mt-auto rounded-[13px] border border-[#A79EE8]/22 bg-[#A79EE8]/14 p-3.5">
          <div className="mb-2 flex items-center gap-2 text-[11.5px] font-semibold text-[#C4BDF2]">
            <Lock className="size-3.5" />
            Aggregate-only console
          </div>
          <p className="text-[11px] leading-relaxed text-[#C4BDF2]/75">
            You can see who completed. You cannot see answers, scores per
            question, or any student&apos;s questions.
          </p>
        </div>
        <div className="flex items-center gap-2.5 px-1">
          <div className="grid size-7 place-items-center rounded-full bg-[#2A3340] text-[11px] font-semibold">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium">{displayName}</p>
            <p className="text-[10.5px] text-white/40">College admin</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg p-1.5 text-white/50 hover:bg-white/10 hover:text-white"
            aria-label="Sign out"
          >
            <LogOut className="size-3.5" />
          </button>
        </div>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col max-md:overflow-y-auto max-md:overscroll-y-contain">
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border bg-card px-4 py-3 md:hidden">
          <div className="flex items-center gap-2">
            <BrandLockup size="md" theme="college" />
            <span className="text-[10px] font-medium uppercase tracking-wider text-subtle">
              College
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger className="inline-flex size-10 items-center justify-center rounded-xl border border-border">
                <Menu className="size-5" />
                <span className="sr-only">Open menu</span>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-ink p-0 text-white">
                <SheetHeader className="border-b border-white/10 px-4 py-4 text-left">
                  <SheetTitle className="text-white">
                    <span className="inline-flex max-w-full items-center overflow-hidden rounded-lg bg-white px-2.5 py-2">
                      <BrandLockup size="md" theme="college" />
                    </span>
                  </SheetTitle>
                  {staff?.college?.name ? (
                    <p className="mt-2 text-[12px] text-white/55">
                      {staff.college.name}
                    </p>
                  ) : null}
                </SheetHeader>
                <div className="px-2 py-3">
                  <NavLinks
                    pathname={pathname}
                    onNavigate={() => setMenuOpen(false)}
                  />
                </div>
                <div className="mt-auto border-t border-white/10 p-4">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      void logout();
                    }}
                    className="flex w-full items-center gap-2 rounded-[10px] px-3 py-2.5 text-[13px] font-medium text-white/75 hover:bg-white/10"
                  >
                    <LogOut className="size-4" />
                    Sign out
                  </button>
                </div>
              </SheetContent>
            </Sheet>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg p-2 text-subtle hover:bg-muted"
              aria-label="Sign out"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
        <main className="px-4 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 lg:px-8 md:pb-5">
          {children}
        </main>
      </div>

      {desktopPrefOpen ? (
        <div
          className="fixed inset-0 z-[200] flex items-end justify-center bg-black/55 p-4 sm:items-center md:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="college-desktop-pref-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl ring-1 ring-black/10">
            <div className="mb-3 grid size-11 place-items-center rounded-full bg-mint text-verdant">
              <Monitor className="size-5" />
            </div>
            <h2
              id="college-desktop-pref-title"
              className="font-display text-[20px] text-ink"
            >
              Best viewed on desktop
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-body">
              Please use a desktop or laptop for the best college portal
              experience. Tables, filters, and programme reports are easier to
              review on a larger screen. You can keep using your phone if you
              prefer.
            </p>
            <Button className="mt-5 w-full" onClick={dismissDesktopPref}>
              Continue on phone
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
