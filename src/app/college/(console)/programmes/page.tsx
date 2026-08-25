"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { CollegeProgrammeSetting } from "@/lib/api/types";
import {
  errorMessage,
  useCollegeProgrammes,
  useUpdateCollegeProgramme,
} from "@/lib/college/queries";
import { cn } from "@/lib/utils";

type LockConfirm = {
  slug: string;
  title: string;
  enrolledStudentCount: number;
};

function platformStatusLabel(status: CollegeProgrammeSetting["status"]) {
  if (status === "available") return "Live";
  if (status === "coming_soon") return "Coming soon";
  return "Not released yet";
}

function statusLine(prog: CollegeProgrammeSetting) {
  if (!prog.configurable) {
    return `${platformStatusLabel(prog.status)} — students see this as coming soon until AwareCampus releases it`;
  }
  if (prog.visible && !prog.locked) {
    return "Visible · Unlocked — students can find and start this";
  }
  if (prog.visible && prog.locked) {
    return "Visible · Locked — shown in Hub, but not startable";
  }
  if (!prog.visible && !prog.locked) {
    return "Hidden · Unlocked — enrolled students can still continue";
  }
  return "Hidden · Locked — hidden and blocked for all students";
}

export default function CollegeProgrammesPage() {
  const { data, error, isPending, isFetching } = useCollegeProgrammes();
  const updateProgramme = useUpdateCollegeProgramme();
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);
  const [lockConfirm, setLockConfirm] = useState<LockConfirm | null>(null);

  const loading = isPending || (isFetching && !data);
  const errorText = error
    ? errorMessage(error, "Could not load programmes")
    : null;
  const programmes = data?.programmes ?? [];

  async function applyUpdate(
    slug: string,
    patch: {
      visible?: boolean;
      locked?: boolean;
      confirmBlockEnrolled?: boolean;
    },
  ) {
    setPendingSlug(slug);
    try {
      await updateProgramme.mutateAsync({ slug, ...patch });
      if (patch.locked === true) {
        toast.success(
          patch.confirmBlockEnrolled
            ? "Programme locked — enrolled students are blocked"
            : "Programme locked for students",
        );
      } else if (patch.locked === false) {
        toast.success("Programme unlocked for students");
      } else if (patch.visible === true) {
        toast.success("Programme visible in student Hub");
      } else if (patch.visible === false) {
        toast.success("Programme hidden from student Hub");
      } else {
        toast.success("Programme updated");
      }
    } catch (err) {
      toast.error(errorMessage(err, "Could not update programme"));
    } finally {
      setPendingSlug(null);
    }
  }

  function onToggleVisible(prog: CollegeProgrammeSetting) {
    if (prog.status !== "available") return;
    void applyUpdate(prog.slug, { visible: !prog.visible });
  }

  function onToggleLocked(prog: CollegeProgrammeSetting) {
    if (prog.status !== "available") return;
    if (prog.locked) {
      void applyUpdate(prog.slug, { locked: false });
      return;
    }
    if (prog.enrolledStudentCount > 0) {
      setLockConfirm({
        slug: prog.slug,
        title: prog.title,
        enrolledStudentCount: prog.enrolledStudentCount,
      });
      return;
    }
    void applyUpdate(prog.slug, { locked: true });
  }

  async function confirmLockAndBlock() {
    if (!lockConfirm) return;
    const { slug } = lockConfirm;
    setLockConfirm(null);
    await applyUpdate(slug, { locked: true, confirmBlockEnrolled: true });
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
          Control Hub access for live programmes. Every catalogue course is
          listed here; coming-soon and unreleased programmes stay visible to
          you, but students cannot start them until AwareCampus goes live.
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
            No programmes are listed yet.
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {programmes.map((prog) => {
              const busy = pendingSlug === prog.slug;
              const canConfigure = prog.configurable !== false && prog.status === "available";
              return (
                <li
                  key={prog.id}
                  className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:gap-5 sm:px-5"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-mint/60 text-verdant">
                      <BookOpen className="size-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14.5px] font-semibold text-ink">
                        {prog.title}
                      </p>
                      <p className="mt-0.5 text-[12px] leading-snug text-subtle">
                        {statusLine(prog)}
                        {prog.estimatedMinutes
                          ? ` · ~${prog.estimatedMinutes} min`
                          : null}
                      </p>
                      {prog.enrolledStudentCount > 0 ? (
                        <p className="mt-1 text-[11.5px] text-subtle">
                          {prog.enrolledStudentCount === 1
                            ? "1 student already enrolled"
                            : `${prog.enrolledStudentCount} students already enrolled`}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {canConfigure ? (
                    <div className="flex shrink-0 flex-col gap-2.5 sm:items-end">
                      <ToggleRow
                        label="Visible"
                        checked={prog.visible}
                        disabled={busy}
                        ariaLabel={`${prog.visible ? "Hide" : "Show"} ${prog.title} in Hub`}
                        onToggle={() => onToggleVisible(prog)}
                      />
                      <ToggleRow
                        label="Locked"
                        checked={prog.locked}
                        disabled={busy}
                        ariaLabel={`${prog.locked ? "Unlock" : "Lock"} ${prog.title}`}
                        onToggle={() => onToggleLocked(prog)}
                        emphasize={prog.locked}
                      />
                    </div>
                  ) : (
                    <p className="shrink-0 text-[12.5px] font-medium text-subtle sm:text-right">
                      {platformStatusLabel(prog.status)}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <p className="text-[12.5px] leading-relaxed text-subtle">
        Defaults for new colleges: HIV &amp; Sexual Health is Visible and
        Unlocked; other live programmes stay Hidden until you show them.
        Coming soon programmes appear here for planning, but students cannot
        start them until AwareCampus releases them. Visible + Locked is
        allowed. Hiding does not remove enrolled students; locking with
        confirmation blocks them until you unlock again.
      </p>

      <Dialog
        open={Boolean(lockConfirm)}
        onOpenChange={(open) => {
          if (!open) setLockConfirm(null);
        }}
      >
        <DialogContent className="sm:max-w-md" showCloseButton>
          <DialogHeader>
            <DialogTitle>Lock programme for enrolled students?</DialogTitle>
            <DialogDescription>
              {lockConfirm
                ? lockConfirm.enrolledStudentCount === 1
                  ? `1 student has already started “${lockConfirm.title}”. Locking will block them from continuing until you unlock it again.`
                  : `${lockConfirm.enrolledStudentCount} students have already started “${lockConfirm.title}”. Locking will block them from continuing until you unlock it again.`
                : null}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="rounded-xl"
              onClick={() => setLockConfirm(null)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="rounded-xl bg-deep text-white hover:bg-deep/90"
              onClick={() => void confirmLockAndBlock()}
            >
              Lock and block them
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  disabled,
  ariaLabel,
  onToggle,
  emphasize,
}: {
  label: string;
  checked: boolean;
  disabled: boolean;
  ariaLabel: string;
  onToggle: () => void;
  emphasize?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 sm:min-w-[11.5rem]">
      <span
        className={cn(
          "text-[12.5px] font-medium",
          emphasize ? "text-apricot-fg" : "text-body",
        )}
      >
        {label}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={onToggle}
        className={cn(
          "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verdant/40",
          checked ? (emphasize ? "bg-apricot" : "bg-verdant") : "bg-border",
          disabled && "opacity-60",
        )}
      >
        <span
          className={cn(
            "inline-block size-5 translate-x-1 rounded-full bg-white shadow transition-transform",
            checked && "translate-x-6",
          )}
        />
      </button>
    </div>
  );
}
