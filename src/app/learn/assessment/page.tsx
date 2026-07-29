"use client";

import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SAMPLE = {
  statement:
    "HIV can be transmitted by sharing food, utensils, or toilets with someone who has HIV.",
  correct: false,
  feedback:
    "HIV is not spread through casual contact. It requires specific bodily fluids entering the bloodstream.",
};

export default function AssessmentPage() {
  const [selected, setSelected] = useState<boolean | null>(null);
  const current = 12;
  const total = 20;

  const answered = selected !== null;
  const isCorrect = selected === SAMPLE.correct;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-ink text-white">
      <header className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-6">
        <Link
          href="/learn"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-[14px] font-medium text-white/70 transition-colors hover:text-white"
        >
          <X className="size-4" />
          Exit assessment
        </Link>
        <span className="font-mono text-[13px] text-white/60">
          {current} / {total}
        </span>
        <PrivacyChip
          label="Private"
          compact
          className="bg-white/10 text-white hover:opacity-90 [&_svg]:text-[#A79EE8]"
        />
      </header>

      <div className="px-4 pt-3 sm:px-6">
        <div className="mx-auto flex max-w-xl gap-1">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full",
                i < current ? "bg-[#8FCDB8]" : "bg-white/15",
              )}
            />
          ))}
        </div>
      </div>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-8 px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-3">
          <span className="text-[12px] font-semibold uppercase tracking-wide text-[#8FCDB8]">
            True or false
          </span>
          <h1 className="font-display text-[26px] leading-snug sm:text-[32px]">
            {SAMPLE.statement}
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {([true, false] as const).map((value) => {
            const picked = selected === value;
            const showResult = answered && picked;
            return (
              <button
                key={String(value)}
                type="button"
                onClick={() => setSelected(value)}
                className={cn(
                  "min-h-14 rounded-xl border px-4 py-3.5 text-[16px] font-semibold transition-colors",
                  !showResult &&
                    "border-white/20 bg-white/5 text-white hover:border-white/35",
                  showResult &&
                    isCorrect &&
                    "border-[#8FCDB8] bg-[#8FCDB8]/15 text-[#8FCDB8]",
                  showResult &&
                    !isCorrect &&
                    "border-apricot bg-apricot/15 text-apricot",
                )}
              >
                {value ? "True" : "False"}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            className={cn(
              "rounded-2xl border p-4",
              isCorrect
                ? "border-[#8FCDB8]/40 bg-[#8FCDB8]/10"
                : "border-apricot/40 bg-apricot/10",
            )}
          >
            <span className="text-sm font-semibold">
              {isCorrect ? "Correct" : "Not quite"}
            </span>
            <p className="mt-1 text-[14px] leading-relaxed text-white/75">
              {SAMPLE.feedback}
            </p>
          </div>
        )}

        <p className="text-[13px] leading-relaxed text-white/50">
          Your college sees pass or fail — not individual answers. You can retake
          as many times as you need.
        </p>

        {answered ? (
          <Button size="lg" className="h-12 rounded-xl bg-white text-ink hover:bg-white/90" render={<Link href={current >= total ? "/learn/result" : "/learn/assessment"} />} nativeButton={false}>
              {current >= total ? "See results" : "Next question"}
            </Button>
        ) : (
          <Button
            size="lg"
            className="h-12 rounded-xl bg-white/50 text-ink/50"
            disabled
          >
            Next question
          </Button>
        )}
      </main>
    </div>
  );
}
