"use client";

import { useMemo, useState } from "react";
import { Lock, Send } from "lucide-react";
import { toast } from "sonner";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { api, ApiError } from "@/lib/api/client";
import { ASK_CATEGORIES } from "@/lib/security/constants";
import { askSchema } from "@/lib/security/validation";
import { cn } from "@/lib/utils";

const IDENTIFIER_PATTERNS = [
  /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/i,
  /\b(my name is|i am|i'm)\s+[A-Z][a-z]+/i,
  /\b(call me|this is)\s+[A-Z][a-z]+/i,
  /\b\d{10}\b/,
];

function looksLikeIdentifier(text: string) {
  return IDENTIFIER_PATTERNS.some((p) => p.test(text));
}

const COMING_SOON = true;

export function AskComposer() {
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  const identifierWarning = useMemo(
    () => question.length > 8 && looksLikeIdentifier(question),
    [question],
  );

  const canSubmit =
    !COMING_SOON &&
    question.trim().length >= 12 &&
    category !== null &&
    !identifierWarning &&
    !pending;

  async function onSubmit() {
    if (COMING_SOON) {
      toast.message("Coming soon", {
        description: "Anonymous ask isn’t open yet — you can still try the form.",
      });
      return;
    }
    if (!category) return;
    const parsed = askSchema.safeParse({ question, category });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Check your question");
      return;
    }

    setPending(true);
    try {
      const result = await api.post<{ accepted: boolean; message: string }>(
        "/api/bff/student/ask",
        parsed.data,
      );
      setSubmitted(true);
      toast.success(result.message);
    } catch (err) {
      toast.error(
        err instanceof ApiError
          ? err.message
          : "Could not send your question",
      );
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-10 text-center">
        <div className="grid size-14 place-items-center rounded-full bg-mint">
          <Lock className="size-6 text-verdant" />
        </div>
        <h2 className="font-display text-[28px] text-ink">Question sent.</h2>
        <p className="max-w-sm text-[15px] leading-relaxed text-body">
          A clinician will answer within 48 hours. It will appear in Resources
          with no link back to you — not even we can tell it was you.
        </p>
        <Button
          variant="outline"
          className="mt-2 h-12 rounded-xl px-6"
          onClick={() => {
            setSubmitted(false);
            setQuestion("");
            setCategory(null);
          }}
        >
          Ask another question
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[32px]">
            Ask anything. No name attached.
          </h1>
          <PrivacyChip label="Anonymous" />
        </div>
        <p className="text-[15px] leading-relaxed text-body">
          Your college never sees this. Don&apos;t include your name, email, or
          phone number — we can&apos;t answer personal follow-ups anyway.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="question" className="text-sm font-medium text-ink">
          Your question
        </label>
        <Textarea
          id="question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. Can you get HIV from sharing a water bottle?"
          className="min-h-[120px] resize-none rounded-xl border-border bg-card px-4 py-3 text-[15px]"
          disabled={pending}
        />
        {identifierWarning && (
          <p className="rounded-xl border border-apricot/40 bg-apricot-soft px-4 py-3 text-[13.5px] leading-relaxed text-apricot-fg">
            This looks like it might include a name or email. Remove anything
            that could identify you — we answer anonymously and can&apos;t reply
            to you directly.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2.5">
        <span className="text-sm font-medium text-ink">Category</span>
        <div className="flex flex-wrap gap-2">
          {ASK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              disabled={pending}
              className={cn(
                "min-h-11 rounded-full border px-4 py-2 text-[13.5px] font-medium transition-colors",
                category === cat
                  ? "border-verdant bg-mint text-deep"
                  : "border-border bg-card text-body hover:border-ink/20",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <Button
        size="lg"
        className="h-12 rounded-xl text-[15px]"
        disabled={COMING_SOON || !canSubmit}
        onClick={onSubmit}
        aria-disabled={COMING_SOON}
      >
        {COMING_SOON
          ? "Send anonymously (Coming soon)"
          : pending
            ? "Sending…"
            : "Send anonymously"}
        <Send data-icon="inline-end" />
      </Button>
    </div>
  );
}
