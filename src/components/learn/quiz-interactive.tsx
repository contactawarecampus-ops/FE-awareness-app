"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import {
  ChoiceOption,
  FeedbackPanel,
  type ChoiceState,
} from "@/components/brand/choice";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api/client";
import type { QuizResponse, QuizSubmitResponse } from "@/lib/api/types";
import { quizSubmitSchema } from "@/lib/security/validation";

export function QuizInteractive({
  quiz,
  moduleId,
}: {
  quiz: QuizResponse;
  moduleId: string;
}) {
  const router = useRouter();
  const questions = quiz.questions;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<QuizSubmitResponse | null>(null);

  const question = questions[index];
  const isLast = index >= questions.length - 1;

  const currentResult = useMemo(() => {
    if (!result || !question) return null;
    return result.results.find((r) => r.questionId === question.id) ?? null;
  }, [result, question]);

  if (!question) {
    return (
      <div className="mx-auto max-w-xl text-center text-body">
        No quiz questions available.
      </div>
    );
  }

  const getState = (optionId: string): ChoiceState => {
    if (result && currentResult) {
      if (optionId === currentResult.correctOptionId) return "correct";
      if (
        optionId === currentResult.selectedOptionId &&
        !currentResult.correct
      ) {
        return "not-quite";
      }
      return "idle";
    }
    return selectedId === optionId ? "selected" : "idle";
  };

  async function submitAll(finalAnswers: Record<string, string>) {
    const payload = {
      answers: questions.map((q) => ({
        questionId: q.id,
        optionId: finalAnswers[q.id],
      })),
    };
    const parsed = quizSubmitSchema.safeParse(payload);
    if (!parsed.success) {
      toast.error("Please answer every question");
      return;
    }

    setPending(true);
    try {
      const data = await api.post<QuizSubmitResponse>(
        `/api/bff/student/modules/${encodeURIComponent(moduleId)}/quiz/submit`,
        parsed.data,
      );
      setResult(data);
      toast.success(`Quiz complete — ${data.score}`);
    } catch (err) {
      toast.error(
        err instanceof ApiError ? err.message : "Could not submit quiz",
      );
    } finally {
      setPending(false);
    }
  }

  function onNext() {
    if (!selectedId || pending) return;
    const nextAnswers = { ...answers, [question.id]: selectedId };
    setAnswers(nextAnswers);

    if (!isLast) {
      setIndex((i) => i + 1);
      setSelectedId(nextAnswers[questions[index + 1]?.id] ?? null);
      return;
    }

    void submitAll(nextAnswers);
  }

  function onContinueAfterResult() {
    if (!result) return;
    if (result.nextModule?.firstLesson?.id) {
      router.push(`/learn/lessons/${result.nextModule.firstLesson.id}`);
    } else {
      router.push("/learn");
    }
    router.refresh();
  }

  const answered = selectedId !== null;
  const showingFeedback = Boolean(result && currentResult);

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[12px] font-medium text-verdant">
          Module {quiz.module.number} quiz · {index + 1} / {questions.length}
        </span>
        <PrivacyChip label="Private" compact />
      </div>

      {result && (
        <div className="rounded-2xl border border-verdant/30 bg-verdant/10 px-4 py-3 text-[14px] text-ink">
          Score {result.score} ({result.percent}%)
        </div>
      )}

      <h1 className="font-display text-[26px] leading-snug text-ink sm:text-[30px]">
        {question.prompt}
      </h1>

      <div className="flex flex-col gap-2.5">
        {question.options.map((option) => (
          <ChoiceOption
            key={option.id}
            label={option.label}
            state={getState(option.id)}
            onClick={() => {
              if (result || pending) return;
              setSelectedId(option.id);
            }}
          />
        ))}
      </div>

      {showingFeedback && currentResult && (
        <FeedbackPanel
          tone={currentResult.correct ? "correct" : "not-quite"}
          title={currentResult.correct ? "Correct" : "Not quite"}
        >
          {currentResult.correct
            ? "Nice — that matches the module content."
            : (currentResult.notQuite ??
              "Review the lesson and try the next module when ready.")}
        </FeedbackPanel>
      )}

      <p className="text-[13px] leading-relaxed text-subtle">
        Your college sees that you finished the quiz — not which options you
        picked or how many tries it took.
      </p>

      {!result ? (
        answered ? (
          <Button
            size="lg"
            className="h-12 w-full rounded-xl text-[15px]"
            disabled={pending}
            onClick={onNext}
          >
            {pending
              ? "Submitting…"
              : isLast
                ? "Finish quiz"
                : "Next question"}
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
        )
      ) : index < questions.length - 1 ? (
        <Button
          size="lg"
          className="h-12 w-full rounded-xl text-[15px]"
          onClick={() => {
            const next = index + 1;
            setIndex(next);
            setSelectedId(answers[questions[next]?.id] ?? null);
          }}
        >
          Review next
          <ArrowRight data-icon="inline-end" />
        </Button>
      ) : (
        <div className="flex flex-col gap-3">
          <Button
            size="lg"
            className="h-12 w-full rounded-xl text-[15px]"
            onClick={onContinueAfterResult}
          >
            Continue
            <ArrowRight data-icon="inline-end" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-12 w-full rounded-xl"
            render={<Link href="/learn" />}
            nativeButton={false}
          >
            Back to dashboard
          </Button>
        </div>
      )}
    </div>
  );
}
