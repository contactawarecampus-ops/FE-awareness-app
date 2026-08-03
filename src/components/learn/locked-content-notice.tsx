import Link from "next/link";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Shown when the student is authenticated but the lesson/assessment is locked.
 * Must never clear the session — only guide them back to the learning path.
 */
export function LockedContentNotice({
  title = "This lesson is locked",
  message = "Finish the earlier lessons in order to unlock this one. Your progress is saved.",
  backHref = "/learn",
  backLabel = "Back to learning",
}: {
  title?: string;
  message?: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-4 rounded-2xl border border-border bg-card p-6 sm:p-8">
      <span className="grid size-11 place-items-center rounded-xl bg-muted text-subtle">
        <Lock className="size-5" aria-hidden />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-[24px] text-ink sm:text-[28px]">
          {title}
        </h1>
        <p className="text-[15px] leading-relaxed text-body">{message}</p>
      </div>
      <Button
        className="h-11 rounded-xl"
        render={<Link href={backHref} />}
        nativeButton={false}
      >
        {backLabel}
      </Button>
    </div>
  );
}
