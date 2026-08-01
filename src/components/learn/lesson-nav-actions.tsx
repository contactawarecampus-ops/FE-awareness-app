"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api/client";
import type { CompleteLessonResponse } from "@/lib/api/types";
import { SLUG_PATTERN } from "@/lib/security/constants";
import { cn } from "@/lib/utils";

export function LessonNavActions({
  lessonSlug,
  moduleComplete,
  nextLessonId,
  previousLessonId,
  assessmentUnlocked,
}: {
  lessonSlug: string;
  moduleComplete: boolean;
  nextLessonId: string | null;
  previousLessonId: string | null;
  assessmentUnlocked?: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onContinue() {
    if (!SLUG_PATTERN.test(lessonSlug)) {
      toast.error("Invalid lesson");
      return;
    }

    setPending(true);
    try {
      const result = await api.post<CompleteLessonResponse>(
        `/api/bff/student/lessons/${encodeURIComponent(lessonSlug)}/complete`,
      );

      const nextId = result.nextLesson?.id ?? nextLessonId;
      if (nextId) {
        router.push(`/learn/lessons/${nextId}`);
      } else if (result.moduleComplete || moduleComplete) {
        if (assessmentUnlocked) {
          router.push("/learn/assessment");
        } else {
          router.push("/learn");
        }
      } else {
        router.push("/learn");
      }
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof ApiError ? err.message : "Could not complete lesson",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-10 flex items-center gap-3">
      {previousLessonId ? (
        <Link
          href={`/learn/lessons/${previousLessonId}`}
          aria-label="Previous lesson"
          className="grid size-12 shrink-0 place-items-center rounded-xl border border-border bg-card text-ink transition-colors hover:bg-muted"
        >
          <ArrowLeft className="size-5" />
        </Link>
      ) : (
        <Link
          href="/learn"
          aria-label="Back to learning"
          className="grid size-12 shrink-0 place-items-center rounded-xl border border-border bg-card text-ink transition-colors hover:bg-muted"
        >
          <ArrowLeft className="size-5" />
        </Link>
      )}
      <Button
        size="lg"
        className={cn("h-12 flex-1 rounded-xl text-[15px]")}
        disabled={pending}
        onClick={onContinue}
      >
        {pending ? (
          "Saving…"
        ) : (
          <span className="inline-flex items-center gap-2">
            Next lesson
            <ArrowRight className="size-4" />
          </span>
        )}
      </Button>
    </div>
  );
}
