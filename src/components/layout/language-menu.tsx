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
      <DropdownMenuContent align="end" className="max-h-[70vh] min-w-[12.5rem] overflow-y-auto">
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
          {DISPLAY_LANGUAGES.map((lang) => (
            <DropdownMenuItem
              key={lang.code}
              disabled
              className="justify-between gap-3 opacity-100 data-disabled:opacity-100"
            >
              <span className="flex flex-col gap-0.5">
                <span className="text-[13px] text-ink">{lang.label}</span>
                <span className="text-[11px] text-subtle">{lang.native}</span>
              </span>
              {lang.current ? (
                <span className="text-[10px] font-medium text-verdant">
                  Current
                </span>
              ) : (
                <span className="text-[10px] font-medium text-subtle">
                  Coming soon
                </span>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function LanguageMenuList({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      {DISPLAY_LANGUAGES.map((lang) => (
        <div
          key={lang.code}
          className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[14px] text-ink/70"
        >
          <span>
            {lang.label}
            {lang.native !== lang.label ? (
              <span className="ml-1.5 text-[12px] text-subtle">{lang.native}</span>
            ) : null}
          </span>
          <span className="text-[11px] text-subtle">
            {lang.current ? "Current" : "Soon"}
          </span>
        </div>
      ))}
    </div>
  );
}
