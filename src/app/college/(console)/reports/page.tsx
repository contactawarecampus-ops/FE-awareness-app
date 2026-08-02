"use client";

import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { errorMessage, useCollegeReportsIndex } from "@/lib/college/queries";
import type { CollegeProgrammeStatus } from "@/lib/api/types";
import { cn } from "@/lib/utils";

function statusLabel(status: CollegeProgrammeStatus) {
  switch (status) {
    case "available":
      return "Live";
    case "coming_soon":
      return "Coming soon";
    case "locked":
      return "Locked";
    default:
      return status;
  }
}

export default function CollegeReportsIndexPage() {
  const { data, error, isPending, isFetching } = useCollegeReportsIndex();
  const loading = isPending || (isFetching && !data);
  const errorText = error
    ? errorMessage(error, "Could not load programmes")
    : null;
  const programmes = data?.programmes ?? [];

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header>
        <p className="text-[11px] font-medium uppercase tracking-[0.13em] text-subtle">
          Reports
        </p>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
          Awareness programmes
        </h1>
        <p className="mt-1 text-[14px] text-body">
          {data
            ? `${data.college.name} · Open a live programme to view or download its outcome report`
            : "Generate an outcome report for each awareness programme"}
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
            No awareness programmes in the catalogue yet.
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {programmes.map((prog) => {
              const row = (
                <div className="flex items-center gap-3 px-4 py-4 sm:px-5">
                  <div className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-mint/60 text-verdant">
                    <FileText className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14.5px] font-semibold text-ink">
                      {prog.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-subtle">
                      <span
                        className={cn(
                          "inline-flex rounded-md px-1.5 py-0.5 text-[11px] font-medium",
                          prog.reportReady
                            ? "bg-mint/70 text-verdant"
                            : "bg-muted text-subtle",
                        )}
                      >
                        {statusLabel(prog.status)}
                      </span>
                    </p>
                  </div>
                  {prog.reportReady ? (
                    <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-verdant">
                      View report
                      <ArrowRight className="size-3.5" />
                    </span>
                  ) : (
                    <span className="shrink-0 text-[12px] text-subtle">
                      Report not ready
                    </span>
                  )}
                </div>
              );

              if (!prog.reportReady) {
                return (
                  <li key={prog.id} className="opacity-80">
                    {row}
                  </li>
                );
              }

              return (
                <li key={prog.id}>
                  <Link
                    href={`/college/reports/${encodeURIComponent(prog.slug)}`}
                    className="block transition-colors hover:bg-muted/40"
                  >
                    {row}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
