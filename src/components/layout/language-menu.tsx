"use client";

import { Globe, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DISPLAY_LANGUAGES } from "@/lib/display-languages";
import { cn } from "@/lib/utils";

/**
 * Navbar language menu — display only. Does not change locale yet.
 * Same dropdown on mobile and desktop.
 */
export function LanguageMenu({ className }: { className?: string }) {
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
      <DropdownMenuContent
        align="end"
        className="max-h-[min(70vh,28rem)] w-[min(calc(100vw-2rem),16.5rem)] min-w-[16.5rem] overflow-y-auto p-1.5"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">
            Language · Coming soon
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {DISPLAY_LANGUAGES.map((lang) => (
            <DropdownMenuItem
              key={lang.code}
              disabled
              className="justify-between gap-3 px-2.5 py-2 opacity-100 data-disabled:opacity-100"
            >
              <span className="min-w-0 truncate text-[13px] text-ink">
                {lang.label}
                {lang.native !== lang.label ? (
                  <span className="ml-1.5 text-subtle">{lang.native}</span>
                ) : null}
              </span>
              <span
                className={cn(
                  "shrink-0 text-[11px] font-medium",
                  lang.current ? "text-verdant" : "text-subtle",
                )}
              >
                {lang.current ? "Current" : "Soon"}
              </span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Inline list matching the dropdown rows (sheet / secondary surfaces). */
export function LanguageMenuList({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col", className)}>
      <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">
        Language · Coming soon
      </p>
      <div className="mx-1 border-t border-border" />
      {DISPLAY_LANGUAGES.map((lang) => (
        <div
          key={lang.code}
          className="flex items-center justify-between gap-3 px-3 py-2"
        >
          <span className="min-w-0 truncate text-[13px] text-ink">
            {lang.label}
            {lang.native !== lang.label ? (
              <span className="ml-1.5 text-subtle">{lang.native}</span>
            ) : null}
          </span>
          <span
            className={cn(
              "shrink-0 text-[11px] font-medium",
              lang.current ? "text-verdant" : "text-subtle",
            )}
          >
            {lang.current ? "Current" : "Soon"}
          </span>
        </div>
      ))}
    </div>
  );
}
