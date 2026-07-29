"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChoiceOption,
  FeedbackPanel,
  type ChoiceState,
} from "@/components/brand/choice";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { Button } from "@/components/ui/button";
import { QUIZ_QUESTION } from "@/lib/data";
import { ArrowRight } from "lucide-react";

type Quiz = typeof QUIZ_QUESTION;

export function QuizInteractive({
  quiz,
  moduleId,
}: {
  quiz: Quiz;
  moduleId: string;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const getState = (option: Quiz["options"][number]): ChoiceState => {
    if (selectedId !== option.id) return "idle";
    return option.correct ? "correct" : "not-quite";
  };

  const selected = quiz.options.find((o) => o.id === selectedId);
  const answered = selectedId !== null;

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[12px] font-medium text-verdant">
          {quiz.module} · {quiz.index} / {quiz.total}
        </span>
        <PrivacyChip label="Private" compact />
      </div>

      <h1 className="font-display text-[26px] leading-snug text-ink sm:text-[30px]">
        {quiz.prompt}
      </h1>

      <div className="flex flex-col gap-2.5">
        {quiz.options.map((option) => (
          <ChoiceOption
            key={option.id}
            label={option.label}
            state={getState(option)}
            onClick={() => setSelectedId(option.id)}
          />
        ))}
      </div>

      {answered && selected && (
        <FeedbackPanel
          tone={selected.correct ? "correct" : "not-quite"}
          title={selected.correct ? "Correct" : "Not quite"}
        >
          {selected.correct
            ? "Testing is the only reliable way to know if you have an STI."
            : quiz.notQuite}
        </FeedbackPanel>
      )}

      <p className="text-[13px] leading-relaxed text-subtle">
        Your college sees that you finished the quiz — not which options you
        picked or how many tries it took.
      </p>

      {answered ? (
        <Button size="lg" className="h-12 w-full rounded-xl text-[15px]" render={<Link href="/learn/quiz/${moduleId}" />} nativeButton={false}>
            {quiz.index < quiz.total ? "Next question" : "Finish quiz"}
            <ArrowRight data-icon="inline-end" />
          </Button>
      ) : (
        <Button
          size="lg"
          className="h-12 w-full rounded-xl text-[15px]"
          disabled
        >
          Next question
          <ArrowRight data-icon="inline-end" />
        </Button>
      )}
    </div>
  );
}
