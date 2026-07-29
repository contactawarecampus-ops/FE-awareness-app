"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type ChoiceState = "idle" | "selected" | "correct" | "not-quite";

export function ChoiceOption({
  label,
  state = "idle",
  onClick,
  className,
}: {
  label: string;
  state?: ChoiceState;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex min-h-12 w-full items-start gap-3 rounded-[13px] border px-4 py-3.5 text-left text-[15px] transition-colors",
        state === "idle" && "border-border bg-card text-body hover:border-ink/20",
        state === "selected" && "border-verdant bg-mint text-deep",
        state === "correct" && "border-verdant bg-mint font-semibold text-deep",
        state === "not-quite" &&
          "border-apricot bg-apricot-soft font-medium text-[#7A4E14]",
        className,
      )}
    >
      <ChoiceIcon state={state} />
      <span className="flex-1 leading-snug">{label}</span>
    </button>
  );
}

function ChoiceIcon({ state }: { state: ChoiceState }) {
  if (state === "correct" || state === "selected") {
    return (
      <span className="mt-0.5 grid size-[19px] shrink-0 place-items-center rounded-full bg-verdant text-white">
        <Check className="size-3" strokeWidth={3} />
      </span>
    );
  }
  if (state === "not-quite") {
    return (
      <span className="mt-0.5 grid size-[22px] shrink-0 place-items-center rounded-full bg-apricot text-white">
        <span className="text-sm font-bold leading-none">!</span>
      </span>
    );
  }
  return (
    <span className="mt-0.5 size-[19px] shrink-0 rounded-full border-2 border-[#CFCBC2]" />
  );
}

export function FeedbackPanel({
  tone = "correct",
  title,
  children,
  className,
}: {
  tone?: "correct" | "not-quite";
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-2xl border bg-card p-4",
        tone === "correct" && "border-verdant/30",
        tone === "not-quite" && "border-apricot/40",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "grid size-5 place-items-center rounded-full text-[11px] font-bold text-white",
            tone === "correct" ? "bg-verdant" : "bg-apricot",
          )}
        >
          {tone === "correct" ? "✓" : "!"}
        </span>
        <span className="text-sm font-semibold text-ink">{title}</span>
      </div>
      <div className="text-sm leading-relaxed text-body">{children}</div>
    </div>
  );
}
