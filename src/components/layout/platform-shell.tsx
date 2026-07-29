"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLockup } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

const content = [
  { href: "/admin", label: "Courses", count: "1" },
  { href: "/admin/modules", label: "Modules", count: "4" },
  { href: "/admin/lessons", label: "Lessons", count: "16" },
  { href: "/admin/questions", label: "Questions", count: "40" },
];

const ops = [
  { href: "/admin/institutions", label: "Institutions", count: "7" },
  { href: "/admin/certificates", label: "Certificates", count: "1,904" },
  { href: "/admin/queue", label: "Question queue", badge: "12" },
];

export function PlatformShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-dvh bg-canvas">
      <aside className="sticky top-0 hidden h-dvh w-[212px] shrink-0 flex-col gap-5 border-r border-border bg-card p-4 lg:flex">
        <div>
          <BrandLockup markVariant="ink" />
          <p className="mt-1 pl-[38px] text-[9px] font-medium uppercase tracking-[0.13em] text-subtle">
            Platform
          </p>
        </div>
        <NavGroup title="Content" items={content} pathname={pathname} />
        <NavGroup title="Operations" items={ops} pathname={pathname} />
        <div className="mt-auto rounded-xl bg-apricot-soft p-3.5">
          <p className="text-[11.5px] font-semibold text-[#7A4E14]">
            6 lessons need review
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-apricot-fg">
            Content cannot be marked publishable until a named health reviewer
            signs off.
          </p>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-3 lg:hidden">
          <BrandLockup markVariant="ink" />
          <span className="text-[10px] font-medium uppercase tracking-wider text-subtle">
            Platform
          </span>
        </div>
        <main className="px-4 py-5 sm:px-6 lg:px-7">{children}</main>
      </div>
    </div>
  );
}

function NavGroup({
  title,
  items,
  pathname,
}: {
  title: string;
  items: {
    href: string;
    label: string;
    count?: string;
    badge?: string;
  }[];
  pathname: string;
}) {
  return (
    <div>
      <p className="mb-1.5 px-3 text-[9.5px] font-medium uppercase tracking-[0.13em] text-[#B4BAC1]">
        {title}
      </p>
      <div className="flex flex-col gap-0.5">
        {items.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center justify-between rounded-lg px-3 py-2.5 text-[12.5px]",
                active
                  ? "bg-mint font-semibold text-deep"
                  : "font-medium text-body hover:bg-muted",
              )}
            >
              {item.label}
              {item.badge ? (
                <span className="rounded-full bg-privacy px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {item.badge}
                </span>
              ) : (
                <span className="font-mono text-[11px] text-[#B4BAC1]">
                  {item.count}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
