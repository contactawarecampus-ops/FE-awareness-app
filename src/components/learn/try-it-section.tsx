"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import {
  ChoiceOption,
  type ChoiceState,
} from "@/components/brand/choice";
import { cn } from "@/lib/utils";

export type TryItContent = {
  prompt: string;
  options: Array<{
    id: string;
    label: string;
    correct?: boolean;
    feedback: string;
  }>;
};

export function TryItSection({
  prompt,
  options,
}: {
  prompt: string;
  options: TryItContent["options"];
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const getState = (option: TryItContent["options"][number]): ChoiceState => {
    if (!selectedId) return "idle";
    if (selectedId !== option.id) return "idle";
    return option.correct ? "correct" : "not-quite";
  };

  const selected = options.find((o) => o.id === selectedId);

  return (
    <section className="rounded-[18px] border border-[#E6E1D8] bg-[#F3F0EA] p-5 sm:p-6">
      <h2 className="mb-3 flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-deep">
        <span aria-hidden>+</span> Try it
      </h2>
      <p className="text-[16px] font-semibold leading-snug text-ink">{prompt}</p>
      <div className="mt-4 flex flex-col gap-2.5">
        {options.map((option) => {
          const state = getState(option);
          const dimmed =
            selectedId !== null && selectedId !== option.id;
          return (
            <ChoiceOption
              key={option.id}
              label={option.label}
              state={state}
              onClick={() => setSelectedId(option.id)}
              className={cn(dimmed && "opacity-55")}
            />
          );
        })}
      </div>
      {selected ? (
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-card px-4 py-3.5">
          <span
            className={cn(
              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white",
              selected.correct ? "bg-verdant" : "bg-apricot",
            )}
          >
            {selected.correct ? (
              <Check className="size-3" strokeWidth={3} />
            ) : (
              "!"
            )}
          </span>
          <p className="text-[14px] leading-relaxed text-body">
            {selected.feedback}
          </p>
        </div>
      ) : null}
    </section>
  );
}
