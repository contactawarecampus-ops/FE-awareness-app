"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, X } from "lucide-react";
import { toast } from "sonner";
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
      <div className="fixed inset-0 z-50 grid place-items-center bg-[#0B1F1A] text-white">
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
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0B1F1A] text-white">
      <header className="px-4 pb-2 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7DB8A3]">
            Final assessment
          </p>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[12px] text-white/80">
              {current} / {total}
            </span>
            <Link
              href="/learn"
              aria-label="Exit assessment"
              className="grid size-9 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-4 flex max-w-xl gap-1">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full",
                i < index && "bg-[#7DB8A3]",
                i === index && "bg-white",
                i > index && "bg-white/15",
              )}
            />
          ))}
        </div>
      </header>

      {assessment.previousAttempt && index === 0 && selected === null ? (
        <p className="mx-auto mt-3 max-w-xl px-4 text-center text-[13px] text-white/50 sm:px-6">
          Last attempt: {assessment.previousAttempt.percent}% (
          {assessment.previousAttempt.passed ? "passed" : "not yet"}). Unlimited
          retakes.
        </p>
      ) : null}

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4">
          <span className="inline-flex w-fit rounded-full border border-white/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/75">
            True or false
          </span>
          <h1 className="font-display text-[26px] leading-snug sm:text-[32px]">
            {question.statement}
          </h1>
        </div>

        <div className="flex flex-col gap-3">
          {([true, false] as const).map((value) => {
            const picked = selected === value;
            return (
              <button
                key={String(value)}
                type="button"
                disabled={pending}
                onClick={() => setSelected(value)}
                className={cn(
                  "flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-4 text-left text-[16px] font-medium transition-colors",
                  !picked &&
                    "border-white/15 bg-white/[0.04] text-white hover:border-white/30",
                  picked && "border-[#7DB8A3] bg-[#7DB8A3]/15 text-white",
                )}
              >
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full border-2",
                    picked
                      ? "border-[#7DB8A3] bg-[#7DB8A3]"
                      : "border-white/35",
                  )}
                >
                  {picked ? (
                    <span className="size-2 rounded-full bg-[#0B1F1A]" />
                  ) : null}
                </span>
                {value ? "True" : "False"}
              </button>
            );
          })}
        </div>

        <div className="flex gap-3 rounded-2xl bg-[#2A2440] px-4 py-3.5 text-[13px] leading-relaxed text-[#C8BFE8]">
          <Lock className="mt-0.5 size-4 shrink-0" />
          <p>
            Feedback is held until the end so the assessment measures what you
            know. Your college receives a pass/fail and nothing else.
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-3 pb-2">
          <Button
            size="lg"
            className="h-12 rounded-xl bg-white text-[15px] font-semibold text-ink hover:bg-white/90 disabled:bg-white/40 disabled:text-ink/50"
            disabled={!answered || pending}
            onClick={onNext}
          >
            {pending ? "Submitting…" : isLast ? "See results" : "Next"}
          </Button>
          <div className="flex items-center justify-between gap-3 text-[13px] text-white/45">
            <Link href="/learn" className="hover:text-white/70">
              Save & exit
            </Link>
            <span>No timer · answers autosave</span>
          </div>
        </div>
      </main>
    </div>
  );
}
