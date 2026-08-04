"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Award, RotateCcw } from "lucide-react";
import { ProgressRing } from "@/components/brand/badges";
import { Button } from "@/components/ui/button";

export function ResultView() {
  const searchParams = useSearchParams();
  const percentRaw = searchParams.get("percent");
  const percent = Number(percentRaw);
  const hasResult =
    percentRaw !== null && Number.isFinite(percent) && percent >= 0;

  if (!hasResult) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-10 text-center">
        <h2 className="font-display text-[28px] text-ink">No result yet</h2>
        <p className="text-[15px] text-body">
          Complete the final assessment to see your score here.
        </p>
        <Button
          size="lg"
          className="h-12 rounded-xl"
          render={<Link href="/learn/assessment" />}
          nativeButton={false}
        >
          Start assessment
        </Button>
      </div>
    );
  }

  const passed = searchParams.get("passed") === "1";
  const correct = searchParams.get("correct");
  const total = searchParams.get("total");
  const threshold = Number(searchParams.get("threshold") ?? 70);
  const scoreLabel = `${Math.round(percent)}%`;
  const detail =
    correct && total ? `${correct} of ${total} correct` : scoreLabel;

  if (passed) {
    return (
      <div className="flex flex-col items-center gap-6 py-6 text-center">
        <ProgressRing value={percent} size={88} stroke={6} label={scoreLabel} />
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-[32px] text-ink">You passed.</h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-body">
            You scored {detail} — above the {threshold}% pass mark. Your
            certificate is ready.
          </p>
        </div>
        <div className="flex w-full max-w-xs flex-col gap-3">
          <Button
            size="lg"
            className="h-12 rounded-xl text-[15px]"
            render={<Link href="/certificate" />}
            nativeButton={false}
          >
            <Award data-icon="inline-start" />
            View certificates
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-12 rounded-xl"
            render={<Link href="/learn" />}
            nativeButton={false}
          >
            Back to dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 py-6 text-center">
      <ProgressRing
        value={percent}
        size={88}
        stroke={6}
        label={scoreLabel}
        className="[&_circle:last-child]:stroke-apricot"
      />
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-[32px] text-ink">Not quite yet.</h2>
        <p className="max-w-sm text-[15px] leading-relaxed text-body">
          You scored {detail} — the pass mark is {threshold}%. Review the
          modules and try again when you&apos;re ready. No limit on retakes.
        </p>
      </div>
      <div className="rounded-2xl border border-destructive/40 bg-destructive/10 px-5 py-4 text-left">
        <p className="text-[13.5px] leading-relaxed text-destructive">
          Wrong answers aren&apos;t failures — they show where a concept needs
          another look. Your college never sees individual scores.
        </p>
      </div>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <Button
          size="lg"
          className="h-12 rounded-xl text-[15px]"
          render={<Link href="/learn/assessment" />}
          nativeButton={false}
        >
          <RotateCcw data-icon="inline-start" />
          Retake assessment
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="h-12 rounded-xl"
          render={<Link href="/learn" />}
          nativeButton={false}
        >
          Review modules
        </Button>
      </div>
    </div>
  );
}
