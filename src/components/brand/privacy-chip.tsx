"use client";

import { Lock } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function PrivacyChip({
  label = "Private to you",
  compact = false,
  className,
}: {
  label?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Sheet>
      <SheetTrigger
        className={cn(
          "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-privacy-soft px-3.5 py-2 text-[12.5px] font-medium text-privacy-fg transition-opacity hover:opacity-90",
          compact && "min-h-0 px-3 py-2",
          className,
        )}
      >
        <Lock className="size-3.5" />
        {!compact && <span>{label}</span>}
        {compact && <span className="sr-only">{label}</span>}
      </SheetTrigger>
      <SheetContent side="bottom" className="mx-auto max-w-lg rounded-t-2xl">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl">
            Here&apos;s exactly what your college can see.
          </SheetTitle>
          <SheetDescription className="text-[15px] text-body">
            Read it once. You can reopen it any time from the lock icon.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-4 flex flex-col gap-3 px-4 pb-6">
          <PrivacyRow
            yes
            title="They see: that you finished"
            detail="Your name in a completion list, and your certificate. That's the whole of it."
          />
          <PrivacyRow
            title="They never see: your answers"
            detail="Quiz responses, wrong answers and retries stay between you and the app."
          />
          <PrivacyRow
            title="They never see: your questions"
            detail="Anonymous questions are stored with no link back to you."
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}

function PrivacyRow({
  title,
  detail,
  yes = false,
}: {
  title: string;
  detail: string;
  yes?: boolean;
}) {
  return (
    <div className="flex gap-3 rounded-2xl border border-border bg-card p-4">
      <div
        className={cn(
          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white",
          yes ? "bg-verdant" : "bg-privacy",
        )}
      >
        {yes ? "✓" : "×"}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm font-semibold text-ink">{title}</span>
        <span className="text-[13px] leading-relaxed text-subtle">{detail}</span>
      </div>
    </div>
  );
}
