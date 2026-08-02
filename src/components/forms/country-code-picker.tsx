"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { ChevronDown, Search } from "lucide-react";
import {
  DEFAULT_DIAL_COUNTRY,
  DIAL_COUNTRIES,
  findDialCountry,
  flagEmoji,
  type DialCountry,
} from "@/lib/countries/dial-codes";
import { cn } from "@/lib/utils";

type CountryCodePickerProps = {
  valueIso?: string;
  onChange: (country: DialCountry) => void;
  disabled?: boolean;
  className?: string;
};

export function CountryCodePicker({
  valueIso = DEFAULT_DIAL_COUNTRY.iso,
  onChange,
  disabled,
  className,
}: CountryCodePickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const selected =
    findDialCountry(valueIso) ?? DEFAULT_DIAL_COUNTRY;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DIAL_COUNTRIES;
    return DIAL_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.iso.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const t = window.setTimeout(() => searchRef.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [open]);

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        if (disabled) return;
        setOpen(next);
      }}
    >
      <Popover.Trigger
        disabled={disabled}
        type="button"
        aria-label="Country calling code"
        className={cn(
          "group inline-flex h-12 min-h-12 w-[7.75rem] shrink-0 items-center justify-between gap-1.5 rounded-xl border border-border bg-card px-3 text-[15px] text-ink outline-none transition-colors",
          "hover:bg-muted/40 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "data-popup-open:bg-muted/50",
          className,
        )}
      >
        <span className="flex min-w-0 items-center gap-1.5">
          <span className="text-[1.05rem] leading-none" aria-hidden>
            {flagEmoji(selected.iso)}
          </span>
          <span className="truncate font-medium tabular-nums">
            {selected.dial}
          </span>
        </span>
        <ChevronDown
          className="size-4 shrink-0 text-subtle transition-transform group-data-popup-open:rotate-180"
          aria-hidden
        />
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner side="bottom" align="start" sideOffset={6}>
          <Popover.Popup
            className={cn(
              "z-50 flex w-[min(100vw-2rem,20rem)] flex-col overflow-hidden rounded-xl border border-border bg-card text-ink shadow-lg outline-none",
              "origin-(--transform-origin) data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            )}
          >
            <div className="border-b border-border p-2">
              <label className="relative block">
                <Search
                  className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-subtle"
                  aria-hidden
                />
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search country..."
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-controls={listId}
                  className="h-10 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-[14px] text-ink outline-none placeholder:text-subtle focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                />
              </label>
            </div>

            <ul
              id={listId}
              role="listbox"
              aria-label="Country calling codes"
              className="max-h-64 overflow-y-auto overscroll-contain p-1"
            >
              {filtered.length === 0 ? (
                <li className="px-3 py-6 text-center text-[13.5px] text-subtle">
                  No countries found
                </li>
              ) : (
                filtered.map((country) => {
                  const isSelected = country.iso === selected.iso;
                  return (
                    <li key={country.iso} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[14px] transition-colors",
                          "hover:bg-muted/70 focus-visible:bg-muted/70 focus-visible:outline-none",
                          isSelected && "bg-muted",
                        )}
                        onClick={() => {
                          onChange(country);
                          setOpen(false);
                        }}
                      >
                        <span className="text-[1.1rem] leading-none" aria-hidden>
                          {flagEmoji(country.iso)}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-ink">
                          {country.name}
                        </span>
                        <span className="shrink-0 tabular-nums text-subtle">
                          {country.dial}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
