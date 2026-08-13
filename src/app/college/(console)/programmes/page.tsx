"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { toast } from "sonner";
import {
  errorMessage,
  useCollegeProgrammes,
  useSetCollegeProgrammeEnabled,
} from "@/lib/college/queries";
import { cn } from "@/lib/utils";

export default function CollegeProgrammesPage() {
  const { data, error, isPending, isFetching } = useCollegeProgrammes();
  const setEnabled = useSetCollegeProgrammeEnabled();
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);

  const loading = isPending || (isFetching && !data);
  const errorText = error
    ? errorMessage(error, "Could not load programmes")
    : null;
  const programmes = data?.programmes ?? [];

  async function toggle(slug: string, enabled: boolean) {
    setPendingSlug(slug);
    try {
      await setEnabled.mutateAsync({ slug, enabled });
      toast.success(
        enabled
          ? "Programme enabled for your students"
          : "Programme hidden from new students",
      );
    } catch (err) {
      toast.error(errorMessage(err, "Could not update programme"));
    } finally {
      setPendingSlug(null);
    }
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header>
        <p className="text-[11px] font-medium uppercase tracking-[0.13em] text-subtle">
          Programmes
        </p>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
          Student programme access
        </h1>
        <p className="mt-1 text-[14px] text-body">
          Choose which live programmes appear in your students&apos; Awareness
          Hub. Disabled programmes stay available in Reports. Students who
          already started a programme can still finish it.
        </p>
      </header>

      {errorText ? (
        <div className="rounded-[14px] border border-apricot/40 bg-apricot-soft p-4 text-[14px] text-apricot-fg">
          {errorText}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-[16px] border border-border bg-card">
        {loading && programmes.length === 0 ? (
          <div className="flex items-center justify-center gap-2.5 px-4 py-14 text-[13.5px] text-subtle">
            <span
              className="size-4 animate-spin rounded-full border-2 border-subtle/25 border-t-deep"
              aria-hidden
            />
            Loading programmes…
          </div>
        ) : programmes.length === 0 ? (
          <p className="px-4 py-10 text-center text-[13.5px] text-subtle">
            No live programmes are available to enable yet.
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {programmes.map((prog) => {
              const busy = pendingSlug === prog.slug;
              return (
                <li
                  key={prog.id}
                  className="flex items-center gap-3 px-4 py-4 sm:px-5"
                >
                  <div className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-mint/60 text-verdant">
                    <BookOpen className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14.5px] font-semibold text-ink">
                      {prog.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-subtle">
                      {prog.enabled ? "Visible to students" : "Hidden from Hub"}
                      {prog.estimatedMinutes
                        ? ` · ~${prog.estimatedMinutes} min`
                        : null}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={prog.enabled}
                    aria-label={`${prog.enabled ? "Disable" : "Enable"} ${prog.title}`}
                    disabled={busy}
                    onClick={() => void toggle(prog.slug, !prog.enabled)}
                    className={cn(
                      "relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verdant/40",
                      prog.enabled ? "bg-verdant" : "bg-border",
                      busy && "opacity-60",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-block size-6 translate-x-1 rounded-full bg-white shadow transition-transform",
                        prog.enabled && "translate-x-7",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <p className="text-[12.5px] leading-relaxed text-subtle">
        Default for new colleges: HIV &amp; Sexual Health is on; other live
        programmes stay off until you enable them. You can turn every programme
        off if needed.
      </p>
    </div>
  );
}
