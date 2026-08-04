"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils";

type PrivacyDataControlsProps = {
  className?: string;
  /** Compact layout for the public privacy page card. */
  variant?: "card" | "section";
};

export function PrivacyDataControls({
  className,
  variant = "card",
}: PrivacyDataControlsProps) {
  const { student, loading, logout } = useAuth();
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  async function onExport() {
    if (!student) return;
    setExporting(true);
    try {
      const data = await api.get<Record<string, unknown>>(
        "/api/bff/student/data-export",
      );
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `awarecampus-data-export-${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success("Data export downloaded");
    } catch (err) {
      toast.error(
        err instanceof ApiError ? err.message : "Could not export your data",
      );
    } finally {
      setExporting(false);
    }
  }

  async function onDelete() {
    if (!student) return;
    if (confirmText.trim().toUpperCase() !== "DELETE") {
      toast.error('Type DELETE to confirm');
      return;
    }
    setDeleting(true);
    try {
      await api.post("/api/bff/student/account/delete", { confirm: "DELETE" });
      await logout();
      toast.success("Your account has been permanently deleted");
      window.location.href = "/";
    } catch (err) {
      toast.error(
        err instanceof ApiError
          ? err.message
          : "Could not delete your account",
      );
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div
        className={cn("h-24 animate-pulse rounded-2xl bg-muted/60", className)}
        aria-busy
      />
    );
  }

  if (!student) {
    return (
      <div
        className={cn(
          "flex flex-col gap-3 sm:flex-row sm:items-center",
          className,
        )}
      >
        <p className="text-[13.5px] leading-relaxed text-body sm:flex-1">
          Sign in to export your data or permanently delete your account.
        </p>
        <Button
          variant="outline"
          className="h-12 min-h-12 rounded-xl bg-card px-5 text-[15px]"
          render={
            <Link href="/login?next=/profile" />
          }
          nativeButton={false}
        >
          Sign in to manage data
        </Button>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div
        className={cn(
          "flex flex-col gap-3",
          variant === "card" ? "sm:flex-row" : "sm:flex-row sm:flex-wrap",
        )}
      >
        <Button
          type="button"
          variant="outline"
          className="h-12 min-h-12 rounded-xl bg-card px-5 text-[15px]"
          disabled={exporting || deleting}
          onClick={() => void onExport()}
        >
          {exporting ? "Preparing export…" : "Export my data"}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-12 min-h-12 rounded-xl border-destructive/30 bg-card px-5 text-[15px] text-destructive hover:bg-destructive/5"
          disabled={exporting || deleting}
          onClick={() => {
            setConfirmOpen(true);
            setConfirmText("");
          }}
        >
          Delete my account
        </Button>
      </div>

      {confirmOpen ? (
        <div className="rounded-2xl border border-destructive/25 bg-destructive/5 p-4">
          <p className="text-[14px] font-semibold text-ink">
            Permanently delete your account?
          </p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-body">
            This removes your profile, course progress, and certificates. It
            cannot be undone. Type <span className="font-mono font-semibold">DELETE</span>{" "}
            to confirm.
          </p>
          <div className="mt-3 flex flex-col gap-2">
            <Label htmlFor="confirm-delete" className="sr-only">
              Type DELETE to confirm
            </Label>
            <Input
              id="confirm-delete"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="DELETE"
              autoComplete="off"
              disabled={deleting}
              className="h-11 rounded-xl font-mono uppercase"
            />
          </div>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              className="h-11 rounded-xl bg-destructive text-white hover:bg-destructive/90"
              disabled={deleting}
              onClick={() => void onDelete()}
            >
              {deleting ? "Deleting…" : "Confirm permanent deletion"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-xl"
              disabled={deleting}
              onClick={() => {
                setConfirmOpen(false);
                setConfirmText("");
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
