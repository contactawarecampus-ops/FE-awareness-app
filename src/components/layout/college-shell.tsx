"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  FileText,
  Lock,
  LogOut,
  Mail,
  Users,
  LayoutDashboard,
} from "lucide-react";
import { BrandLockup } from "@/components/brand/logo";
import { api } from "@/lib/api/client";
import type { PublicCollegeStaff } from "@/lib/api/types";
import { cn } from "@/lib/utils";

const links = [
  { href: "/college", label: "Overview", icon: LayoutDashboard },
  { href: "/college/students", label: "Students", icon: Users },
  { href: "/college/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/college/reports", label: "Reports", icon: FileText },
  { href: "/college/invitations", label: "Invitations", icon: Mail },
];

export function CollegeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [staff, setStaff] = useState<PublicCollegeStaff | null>(null);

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
    <div className="flex min-h-dvh bg-canvas">
      <aside className="sticky top-0 hidden h-dvh w-[220px] shrink-0 flex-col gap-5 bg-ink p-4 text-white md:flex">
        <div>
          <div className="rounded-xl bg-white px-2.5 py-2">
            <BrandLockup size="sm" />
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
        <nav className="flex flex-col gap-0.5">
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
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 border-b border-border bg-card px-4 py-3 md:hidden">
          <div className="flex items-center gap-2">
            <BrandLockup size="sm" />
            <span className="text-[10px] font-medium uppercase tracking-wider text-subtle">
              College
            </span>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg p-2 text-subtle hover:bg-muted"
            aria-label="Sign out"
          >
            <LogOut className="size-4" />
          </button>
        </div>
        <main className="px-4 py-5 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
