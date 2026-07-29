"use client";

import { useState } from "react";
import {
  ChoiceOption,
  FeedbackPanel,
  type ChoiceState,
} from "@/components/brand/choice";
import { CURRENT_LESSON } from "@/lib/data";

type TryIt = (typeof CURRENT_LESSON)["tryIt"];

export function TryItSection({ tryIt }: { tryIt: TryIt }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const getState = (option: TryIt["options"][number]): ChoiceState => {
    if (selectedId !== option.id) return "idle";
    return option.correct ? "correct" : "not-quite";
  };

  const selected = tryIt.options.find((o) => o.id === selectedId);

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-[13px] font-semibold uppercase tracking-wide text-subtle">
        Try it
      </h2>
      <p className="text-[16px] font-medium leading-snug text-ink">
        {tryIt.prompt}
      </p>
      <div className="flex flex-col gap-2.5">
        {tryIt.options.map((option) => (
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
