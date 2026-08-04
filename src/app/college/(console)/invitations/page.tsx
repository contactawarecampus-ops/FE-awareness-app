"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  Mail,
} from "lucide-react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { ApiError } from "@/lib/api/client";
import type { CollegeInviteStatus, InviteUploadJob } from "@/lib/api/types";
import {
  errorMessage,
  isJobActive,
  useActiveInviteUploadJob,
  useCollegeInvitations,
  useInviteUploadJob,
  useResendCollegeInvite,
  useStartInviteUploadJob,
} from "@/lib/college/queries";
import {
  INVITE_UPLOAD_MAX_ROWS,
  parseInviteUploadFile,
  validateInviteUploadFile,
} from "@/lib/college/invite-upload-file";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function statusLabel(status: CollegeInviteStatus) {
  switch (status) {
    case "pending":
      return "Pending";
    case "expired":
      return "Expired";
    case "accepted":
      return "Accepted";
    case "linked":
      return "Linked";
    default:
      return status;
  }
}

function formatExpiry(iso: string) {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function SummaryStat({
  label,
  value,
  tip,
}: {
  label: string;
  value: number;
  tip: string;
}) {
  return (
    <li>
      <span
        className="cursor-help underline decoration-dotted decoration-subtle/70 underline-offset-2"
        title={tip}
      >
        {label}
      </span>
      : {value}
    </li>
  );
}

function JobProgressCard({ job }: { job: InviteUploadJob }) {
  const pct =
    job.total > 0 ? Math.min(100, Math.round((job.processed / job.total) * 100)) : 0;
  const active = isJobActive(job);
  const problems = job.problemResults ?? [];

  return (
    <section className="rounded-[16px] border border-border bg-card p-6">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-[16px] font-semibold text-ink">
          {active ? "Upload in progress" : "Last upload"}
        </h2>
        <span
          className={cn(
            "rounded-md px-1.5 py-0.5 text-[11px] font-medium capitalize",
            active
              ? "bg-mint/70 text-verdant"
              : job.status === "failed"
                ? "bg-apricot-soft text-apricot-fg"
                : "bg-muted text-subtle",
          )}
        >
          {job.status}
        </span>
      </div>

      <p className="mt-2 text-[14px] text-body">
        Processed {job.processed.toLocaleString()} / {job.total.toLocaleString()}
        {active ? "…" : ""}
      </p>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-verdant transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-2 text-[13px] text-body sm:grid-cols-3">
        <SummaryStat
          label="Invited"
          value={job.summary.invited}
          tip="New invite emails created for students who do not have an AwareCampus account yet."
        />
        <SummaryStat
          label="Linked"
          value={job.summary.linked}
          tip="Students who already had an independent AwareCampus account were moved onto your college roster. No new invite email was needed."
        />
        <SummaryStat
          label="Already members"
          value={job.summary.alreadyMember}
          tip="These emails were already registered students at your college. Department/year were updated if provided; no invite was sent."
        />
        <SummaryStat
          label="Conflicts"
          value={job.summary.conflict}
          tip="These emails already belong to another college on AwareCampus, so they could not be invited or linked here."
        />
        <SummaryStat
          label="Resent"
          value={job.summary.resent}
          tip="A pending invite already existed for this email, so the invite link was refreshed and sent again."
        />
        <SummaryStat
          label="Invalid"
          value={job.summary.invalid}
          tip="Rows that failed validation (for example a bad email address) and were skipped."
        />
      </ul>

      {job.errorMessage ? (
        <p className="mt-3 text-[13px] text-apricot-fg">{job.errorMessage}</p>
      ) : null}

      {problems.length > 0 ? (
        <div className="mt-4 max-h-56 overflow-y-auto rounded-[12px] bg-apricot-soft px-3 py-3 text-[13px] text-apricot-fg">
          <div className="mb-2 flex gap-2 font-medium">
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            {job.problemCount} row{job.problemCount === 1 ? "" : "s"} need attention
          </div>
          <ul className="space-y-1 pl-6">
            {problems.map((row) => (
              <li key={`${row.email}-${row.status}`}>
                <span className="font-medium">{row.email}</span> — {row.message}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {active ? (
        <p className="mt-3 text-[12px] text-subtle">
          Please wait — you can upload another CSV only after this finishes.
        </p>
      ) : null}
    </section>
  );
}

export default function CollegeInvitationsPage() {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [trackedJobId, setTrackedJobId] = useState<string | null>(null);
  const [completedJob, setCompletedJob] = useState<InviteUploadJob | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const notifiedJobId = useRef<string | null>(null);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("pageSize", String(pageSize));
    params.set("status", status);
    return params.toString();
  }, [page, pageSize, status]);

  const { data, error, isPending, isFetching } =
    useCollegeInvitations(queryString);
  const { data: activeData } = useActiveInviteUploadJob();
  const pollJobId =
    trackedJobId ??
    (activeData?.job && isJobActive(activeData.job) ? activeData.job.id : null);
  const { data: trackedData } = useInviteUploadJob(pollJobId);
  const startJob = useStartInviteUploadJob();
  const resendMutation = useResendCollegeInvite();

  const liveJob =
    trackedData?.job ??
    activeData?.job ??
    (completedJob && !isJobActive(completedJob) ? completedJob : null);

  const uploadBusy =
    startJob.isPending || isJobActive(liveJob) || isJobActive(activeData?.job);

  useEffect(() => {
    const job = trackedData?.job ?? activeData?.job;
    if (!job || isJobActive(job)) return;

    if (
      (job.status === "completed" || job.status === "failed") &&
      notifiedJobId.current !== job.id
    ) {
      notifiedJobId.current = job.id;
      // Defer state updates so this effect only observes external job status.
      queueMicrotask(() => {
        setCompletedJob(job);
        setTrackedJobId(null);
        setPage(1);
      });
      void queryClient.invalidateQueries({ queryKey: ["college"] });
      if (job.status === "completed") {
        toast.success(
          `Upload complete — ${job.summary.invited} invited, ${job.summary.linked} linked`,
        );
      } else {
        toast.error(job.errorMessage || "Upload failed");
      }
    }
  }, [trackedData?.job, activeData?.job, queryClient]);

  const loading = isPending || isFetching;
  const invitations = data?.invitations ?? [];
  const total = data?.pagination.total ?? 0;
  const totalPages = data?.pagination.totalPages ?? 0;
  const currentPage = data?.pagination.page ?? page;
  const errorText = error
    ? errorMessage(error, "Could not load invitations")
    : null;

  async function handleFile(file: File | null) {
    if (!file || uploadBusy) return;
    const fileError = validateInviteUploadFile(file);
    if (fileError) {
      toast.error(fileError);
      return;
    }
    try {
      const parsed = await parseInviteUploadFile(file);
      if (!parsed.ok) {
        toast.error(parsed.error);
        return;
      }
      if (parsed.duplicateCount > 0) {
        toast.message(
          `Removed ${parsed.duplicateCount} duplicate email${parsed.duplicateCount === 1 ? "" : "s"} from the file`,
        );
      }
      const result = await startJob.mutateAsync(parsed.rows);
      if (result.job) {
        setTrackedJobId(result.job.id);
        setCompletedJob(result.job);
        notifiedJobId.current = null;
        toast.message(
          `Processing ${result.job.total.toLocaleString()} rows…`,
        );
      }
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Upload failed. Try again.";
      toast.error(message);
    }
  }

  async function handleResend(id: string) {
    try {
      await resendMutation.mutateAsync(id);
      toast.success("Invitation resent");
    } catch (err) {
      toast.error(
        err instanceof ApiError ? err.message : "Could not resend invite",
      );
    }
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <header>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
          Invitations
        </h1>
        <p className="mt-1 text-[14px] text-body">
          Upload a CSV of students with email, department, year, and fullName
          (or name). The name is locked when students accept their invite. Any
          email provider is allowed. Existing independent learners are linked
          automatically.
        </p>
      </header>

      <section className="rounded-[16px] border border-border bg-card p-6">
        <div
          className={cn(
            "flex flex-col items-center justify-center gap-5 rounded-[14px] bg-canvas px-6 py-12 text-center transition-colors",
            dragOver && !uploadBusy && "bg-mint/50 ring-2 ring-verdant/40 ring-inset",
            uploadBusy && "opacity-70",
          )}
          onDragEnter={(e) => {
            e.preventDefault();
            if (!uploadBusy) setDragOver(true);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (!uploadBusy) setDragOver(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            setDragOver(false);
          }}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const file = e.dataTransfer.files?.[0] ?? null;
            if (file && !uploadBusy) {
              void handleFile(file);
            }
          }}
        >
          <CloudUpload
            className="size-14 text-verdant"
            strokeWidth={1.25}
            aria-hidden
          />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="/templates/student-invitations-template.csv"
              download="student-invitations-template.csv"
              className="inline-flex h-10 items-center rounded-full border-2 border-verdant bg-card px-5 text-[14px] font-semibold text-verdant transition-colors hover:bg-mint"
            >
              Download template
            </a>
            <label className="inline-flex">
              <input
                type="file"
                accept=".csv,text/csv"
                className="sr-only"
                disabled={uploadBusy}
                onChange={(e) => {
                  void handleFile(e.target.files?.[0] ?? null);
                  e.target.value = "";
                }}
              />
              <span
                className={cn(
                  "inline-flex h-10 items-center rounded-full bg-verdant px-5 text-[14px] font-semibold text-white shadow-sm transition-colors",
                  uploadBusy
                    ? "cursor-not-allowed opacity-60"
                    : "cursor-pointer hover:bg-verdant/90",
                )}
              >
                {uploadBusy ? "Uploading…" : "Upload"}
              </span>
            </label>
          </div>

          <p className="max-w-sm text-[13px] text-body">
            {uploadBusy
              ? "Upload locked until the current job finishes"
              : "or drag a CSV file here to upload"}
          </p>
          <p className="max-w-md text-[12px] text-subtle">
            Required: email, department, year, fullName (or name) · max{" "}
            {INVITE_UPLOAD_MAX_ROWS.toLocaleString()} rows · From Excel: File →
            Save As → CSV
          </p>
        </div>

        <div className="mt-5 rounded-[12px] bg-muted/50 p-4">
          <p className="mb-2 text-[12px] font-medium uppercase tracking-wider text-subtle">
            Sample format (opens in Excel)
          </p>
          <pre className="overflow-x-auto font-mono text-[11.5px] leading-relaxed text-body">
            {`email,department,year,fullName
student1@gmail.com,B.Sc Nursing,2,Priya Sharma
student2@democollege.edu,B.E,3,Rohan Mehta`}
          </pre>
        </div>
      </section>

      {liveJob ? <JobProgressCard job={liveJob} /> : null}

      <section className="rounded-[16px] border border-border bg-card p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Mail className="size-4 text-verdant" />
            <h2 className="text-[16px] font-semibold text-ink">Invitations</h2>
          </div>
          <Select
            value={status}
            onValueChange={(value) => {
              if (value == null) return;
              setStatus(value);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-9 w-full sm:w-[160px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
              <SelectItem value="accepted">Accepted</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {errorText ? (
          <div className="mt-4 rounded-[12px] border border-apricot/40 bg-apricot-soft p-3 text-[13px] text-apricot-fg">
            {errorText}
          </div>
        ) : null}

        {loading && invitations.length === 0 ? (
          <div className="mt-6 flex items-center justify-center gap-2.5 py-10 text-[13.5px] text-subtle">
            <span
              className="size-4 animate-spin rounded-full border-2 border-subtle/25 border-t-deep"
              aria-hidden
            />
            Loading invitations…
          </div>
        ) : invitations.length === 0 ? (
          <p className="mt-3 text-[13px] text-subtle">No invitations yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {invitations.map((row) => (
              <li
                key={row.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-medium text-ink">
                    {row.email}
                  </p>
                  <p className="mt-0.5 text-[12px] text-subtle">
                    {[row.department, row.year ? `Year ${row.year}` : null]
                      .filter(Boolean)
                      .join(" · ") || "No department"}
                    {" · "}
                    Expires {formatExpiry(row.expiresAt)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={cn(
                      "rounded-md px-1.5 py-0.5 text-[11px] font-medium capitalize",
                      row.status === "pending"
                        ? "bg-mint/70 text-verdant"
                        : row.status === "expired"
                          ? "bg-apricot-soft text-apricot-fg"
                          : "bg-muted text-subtle",
                    )}
                  >
                    {statusLabel(row.status)}
                  </span>
                  {row.status === "pending" ? (
                    <button
                      type="button"
                      disabled={resendMutation.isPending}
                      onClick={() => void handleResend(row.id)}
                      className="h-8 rounded-lg border border-border px-2.5 text-[12px] font-medium text-ink hover:bg-muted disabled:opacity-40"
                    >
                      Resend
                    </button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex items-center justify-between gap-2 text-[13px] text-subtle">
          <span>
            {total === 0
              ? "0 invitations"
              : `Page ${currentPage} of ${totalPages} · ${total.toLocaleString()} total`}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={loading || currentPage <= 1}
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-border px-2.5 font-medium text-ink disabled:opacity-40"
            >
              <ChevronLeft className="size-3.5" />
              Prev
            </button>
            <button
              type="button"
              disabled={loading || totalPages === 0 || currentPage >= totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-border px-2.5 font-medium text-ink disabled:opacity-40"
            >
              Next
              <ChevronRight className="size-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
