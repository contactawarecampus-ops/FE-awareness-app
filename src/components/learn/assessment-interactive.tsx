"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api/client";
import type {
  AssessmentResponse,
  AssessmentSubmitResponse,
} from "@/lib/api/types";
import { assessmentSubmitSchema } from "@/lib/security/validation";
import { cn } from "@/lib/utils";

export function AssessmentInteractive({
  assessment,
}: {
  assessment: AssessmentResponse;
}) {
  const router = useRouter();
  const questions = assessment.questions;
  const total = questions.length;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<boolean | null>(null);
  const [pending, setPending] = useState(false);

  const question = questions[index];
  const current = index + 1;
  const isLast = index >= total - 1;
  const answered = selected !== null;

  if (!question) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-ink text-white">
        No assessment questions available.
      </div>
    );
  }

  async function submitAll(finalAnswers: Record<string, boolean>) {
    const payload = {
      answers: questions.map((q) => ({
        questionId: q.id,
        answer: finalAnswers[q.id],
      })),
    };
    const parsed = assessmentSubmitSchema.safeParse(payload);
    if (!parsed.success) {
      toast.error("Please answer every question");
      return;
    }

    setPending(true);
    try {
      const data = await api.post<AssessmentSubmitResponse>(
        "/api/bff/student/assessment/submit",
        parsed.data,
      );
      const params = new URLSearchParams({
        percent: String(data.percent),
        passed: data.passed ? "1" : "0",
        correct: String(data.correctCount),
        total: String(data.total),
        threshold: String(data.passThresholdPercent),
      });
      if (data.certificate?.code) {
        params.set("cert", data.certificate.code);
      }
      router.replace(`/learn/result?${params.toString()}`);
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof ApiError
          ? err.message
          : "Could not submit assessment",
      );
    } finally {
      setPending(false);
    }
  }

  function onNext() {
    if (selected === null || pending) return;
    const nextAnswers = { ...answers, [question.id]: selected };
    setAnswers(nextAnswers);

    if (!isLast) {
      const nextIndex = index + 1;
      setIndex(nextIndex);
      const nextId = questions[nextIndex]?.id;
      setSelected(
        nextId !== undefined && nextId in nextAnswers
          ? nextAnswers[nextId]!
          : null,
      );
      return;
    }

    void submitAll(nextAnswers);
  }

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

      {assessment.previousAttempt && index === 0 && selected === null && (
        <p className="mx-auto mt-4 max-w-xl px-4 text-center text-[13px] text-white/55 sm:px-6">
          Last attempt: {assessment.previousAttempt.percent}% (
          {assessment.previousAttempt.passed ? "passed" : "not yet"}). Unlimited
          retakes.
        </p>
      )}

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-8 px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-3">
          <span className="text-[12px] font-semibold uppercase tracking-wide text-[#8FCDB8]">
            True or false
          </span>
          <h1 className="font-display text-[26px] leading-snug sm:text-[32px]">
            {question.statement}
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {([true, false] as const).map((value) => {
            const picked = selected === value;
            return (
              <button
                key={String(value)}
                type="button"
                disabled={pending}
                onClick={() => setSelected(value)}
                className={cn(
                  "min-h-14 rounded-xl border px-4 py-3.5 text-[16px] font-semibold transition-colors",
                  !picked &&
                    "border-white/20 bg-white/5 text-white hover:border-white/35",
                  picked &&
                    "border-[#8FCDB8] bg-[#8FCDB8]/15 text-[#8FCDB8]",
                )}
              >
                {value ? "True" : "False"}
              </button>
            );
          })}
        </div>

        <p className="text-[13px] leading-relaxed text-white/50">
          Your college sees pass or fail — not individual answers. Pass mark is{" "}
          {assessment.course.passThresholdPercent}%. You can retake as many
          times as you need.
        </p>

        {answered ? (
          <Button
            size="lg"
            className="h-12 rounded-xl bg-white text-ink hover:bg-white/90"
            disabled={pending}
            onClick={onNext}
          >
            {pending
              ? "Submitting…"
              : isLast
                ? "See results"
                : "Next question"}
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
