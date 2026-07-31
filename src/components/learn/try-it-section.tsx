"use client";

import { useState } from "react";
import {
  ChoiceOption,
  FeedbackPanel,
  type ChoiceState,
} from "@/components/brand/choice";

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
    if (selectedId !== option.id) return "idle";
    return option.correct ? "correct" : "not-quite";
  };

  const selected = options.find((o) => o.id === selectedId);

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-[13px] font-semibold uppercase tracking-wide text-subtle">
        Try it
      </h2>
      <p className="text-[16px] font-medium leading-snug text-ink">{prompt}</p>
      <div className="flex flex-col gap-2.5">
        {options.map((option) => (
          <ChoiceOption
            key={option.id}
            label={option.label}
            state={getState(option)}
            onClick={() => setSelectedId(option.id)}
          />
        ))}
      </div>
      {selected && (
        <FeedbackPanel
          tone={selected.correct ? "correct" : "not-quite"}
          title={selected.correct ? "That's right" : "Not quite"}
        >
          {selected.feedback}
        </FeedbackPanel>
      )}
    </section>
  );
}
