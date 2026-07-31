"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api/client";
import type { CompleteLessonResponse } from "@/lib/api/types";
import { SLUG_PATTERN } from "@/lib/security/constants";

export function CompleteLessonButton({
  lessonSlug,
  quizAvailable,
  moduleId,
  nextLessonId,
}: {
  lessonSlug: string;
  quizAvailable: boolean;
  moduleId: string;
  nextLessonId: string | null;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onComplete() {
    if (!SLUG_PATTERN.test(lessonSlug)) {
      toast.error("Invalid lesson");
      return;
    }

    setPending(true);
    try {
      const result = await api.post<CompleteLessonResponse>(
        `/api/bff/student/lessons/${encodeURIComponent(lessonSlug)}/complete`,
      );

      if (result.quizUnlocked || quizAvailable) {
        router.push(`/learn/quiz/${moduleId}`);
      } else if (result.nextLesson?.id ?? nextLessonId) {
        router.push(
          `/learn/lessons/${result.nextLesson?.id ?? nextLessonId}`,
        );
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
    <Button
      size="lg"
      className="h-12 rounded-xl text-[15px]"
      disabled={pending}
      onClick={onComplete}
    >
      {pending
        ? "Saving…"
        : quizAvailable
          ? "Finish & take quiz"
          : "Mark complete & continue"}
    </Button>
  );
}
