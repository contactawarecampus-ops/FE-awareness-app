"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Mail, Upload } from "lucide-react";
import { toast } from "sonner";
import { api, ApiError } from "@/lib/api/client";
import type { InviteUploadResponse } from "@/lib/api/types";

type InviteListItem = {
  id: string;
  email: string;
  department: string | null;
  year: string | null;
  status: string;
  createdAt: string;
};

function parseCsv(text: string): Array<{
  email: string;
  department?: string;
  year?: string;
}> {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return [];

  const header = lines[0].toLowerCase().split(",").map((h) => h.trim());
  const emailIdx = header.indexOf("email");
  if (emailIdx < 0) {
    return lines
      .filter((l) => l.includes("@"))
      .map((email) => ({ email: email.replace(/^"|"$/g, "") }));
  }

  const deptIdx = header.indexOf("department");
  const yearIdx = header.indexOf("year");
  const rows: Array<{ email: string; department?: string; year?: string }> = [];

  for (const line of lines.slice(1)) {
    const cols = line.split(",").map((c) => c.trim().replace(/^"|"$/g, ""));
    const email = cols[emailIdx]?.toLowerCase();
    if (!email) continue;
    rows.push({
      email,
      department: deptIdx >= 0 ? cols[deptIdx] || undefined : undefined,
      year: yearIdx >= 0 ? cols[yearIdx] || undefined : undefined,
    });
  }
  return rows;
}

export default function CollegeInvitationsPage() {
  const [pending, setPending] = useState(false);
  const [lastUpload, setLastUpload] = useState<InviteUploadResponse | null>(
    null,
  );
  const [recent, setRecent] = useState<InviteListItem[]>([]);

  const loadRecent = useCallback(async () => {
    try {
      const data = await api.get<{ invitations: InviteListItem[] }>(
        "/api/college/invitations",
      );
      setRecent(data.invitations ?? []);
    } catch {
      // session may be missing — shell handles redirect
    }
  }, []);

  useEffect(() => {
    void loadRecent();
  }, [loadRecent]);

  async function onFile(file: File | null) {
    if (!file) return;
    setPending(true);
    setLastUpload(null);
    try {
      const text = await file.text();
      const students = parseCsv(text);
      if (students.length === 0) {
        toast.error("No emails found in that file");
        return;
      }
      const result = await api.post<InviteUploadResponse>(
        "/api/college/invitations",
        { students },
      );
      setLastUpload(result);
      toast.success(
        `Processed ${students.length} rows — ${result.summary.invited} invited, ${result.summary.linked} linked`,
      );
      await loadRecent();
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Upload failed. Try again.";
      toast.error(message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <header>
        <h1 className="font-display text-[28px] text-ink sm:text-[32px]">
          Invitations
        </h1>
        <p className="mt-1 text-[14px] text-body">
          Upload a CSV of student emails. Any email provider is allowed — Gmail,
          college mail, etc. Existing independent learners are linked to your
          college automatically.
        </p>
      </header>

      <section className="rounded-[16px] border border-border bg-card p-6">
        <div className="flex flex-col items-center gap-4 rounded-[14px] border-2 border-dashed border-border bg-canvas px-6 py-10 text-center">
          <div className="grid size-12 place-items-center rounded-full bg-mint text-verdant">
            <Upload className="size-5" />
          </div>
          <div>
            <p className="text-[15px] font-semibold text-ink">
              Drop your CSV here
            </p>
            <p className="mt-1 text-[13px] text-subtle">
              Required columns: email · optional: department, year
            </p>
          </div>
          <label className="inline-flex">
            <input
              type="file"
              accept=".csv,text/csv"
              className="sr-only"
              disabled={pending}
              onChange={(e) => void onFile(e.target.files?.[0] ?? null)}
            />
            <span className="inline-flex h-9 cursor-pointer items-center rounded-[10px] border border-border bg-card px-4 text-[14px] font-medium text-ink hover:bg-muted">
              {pending ? "Uploading…" : "Choose file"}
            </span>
          </label>
        </div>

        <div className="mt-5 rounded-[12px] bg-muted/50 p-4">
          <p className="mb-2 text-[12px] font-medium uppercase tracking-wider text-subtle">
            Sample format
          </p>
          <pre className="overflow-x-auto font-mono text-[11.5px] leading-relaxed text-body">
            {`email,department,year
student1@gmail.com,B.Sc Nursing,2
student2@democollege.edu,B.E,3`}
          </pre>
        </div>
      </section>

      {lastUpload ? (
        <section className="rounded-[16px] border border-border bg-card p-6">
          <h2 className="text-[16px] font-semibold text-ink">Last upload</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-[13px] text-body sm:grid-cols-3">
            <li>Invited: {lastUpload.summary.invited}</li>
            <li>Linked: {lastUpload.summary.linked}</li>
            <li>Already members: {lastUpload.summary.alreadyMember}</li>
            <li>Conflicts: {lastUpload.summary.conflict}</li>
            <li>Resent: {lastUpload.summary.resent}</li>
            <li>Invalid: {lastUpload.summary.invalid}</li>
          </ul>
          {lastUpload.results.some((r) => r.status === "conflict") ? (
            <div className="mt-4 flex gap-2 rounded-[12px] bg-apricot-soft px-3 py-2 text-[13px] text-apricot-fg">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <p>
                Some emails belong to another college and were skipped. Contact
                AwareCampus support to resolve transfers.
              </p>
            </div>
          ) : null}
        </section>
      ) : null}

      <section className="rounded-[16px] border border-border bg-card p-6">
        <div className="flex items-center gap-2">
          <Mail className="size-4 text-verdant" />
          <h2 className="text-[16px] font-semibold text-ink">Recent invites</h2>
        </div>
        {recent.length === 0 ? (
          <p className="mt-3 text-[13px] text-subtle">No invitations yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {recent.map((row) => (
              <li
                key={row.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3 text-[13px]"
              >
                <span className="font-medium text-ink">{row.email}</span>
                <span className="text-subtle">{row.status}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
