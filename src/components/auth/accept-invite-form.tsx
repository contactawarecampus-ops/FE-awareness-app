"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Lock } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth/auth-provider";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api/client";
import type { AuthSessionResponse } from "@/lib/api/types";
import { postAuthDestination } from "@/lib/auth/routing";
import { acceptInviteSchema } from "@/lib/security/validation";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

const passwordRules = [
  {
    id: "length",
    label: "At least 8 characters",
    test: (p: string) => p.length >= 8,
  },
  {
    id: "case",
    label: "Upper and lowercase letters",
    test: (p: string) => /[A-Z]/.test(p) && /[a-z]/.test(p),
  },
  {
    id: "number",
    label: "At least one number",
    test: (p: string) => /\d/.test(p),
  },
  {
    id: "symbol",
    label: "At least one symbol (!@#$%…)",
    test: (p: string) => /[^A-Za-z0-9]/.test(p),
  },
] as const;

function passwordStrength(password: string) {
  return passwordRules.filter((rule) => rule.test(password)).length;
}

type InvitePreview = {
  email: string;
  fullName: string | null;
  collegeName: string;
};

type PreviewState =
  | { status: "loading" }
  | { status: "ready"; preview: InvitePreview }
  | { status: "missing_name"; preview: InvitePreview }
  | { status: "error"; message: string };

export function AcceptInviteForm({
  initialToken = "",
}: {
  initialToken?: string;
}) {
  const router = useRouter();
  const { setStudent } = useAuth();
  const token = initialToken.trim();
  const [accepted, setAccepted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [previewState, setPreviewState] = useState<PreviewState>({
    status: "loading",
  });

  const strength = useMemo(() => passwordStrength(password), [password]);

  useEffect(() => {
    if (!token || token.length < 32) return;
    let cancelled = false;
    void (async () => {
      try {
        const data = await api.get<InvitePreview>(
          `/api/invite/preview?token=${encodeURIComponent(token)}`,
        );
        if (cancelled) return;
        const name = data.fullName?.trim() ?? "";
        if (name.length < 2) {
          setPreviewState({ status: "missing_name", preview: data });
        } else {
          setPreviewState({ status: "ready", preview: data });
        }
      } catch (err) {
        if (cancelled) return;
        setPreviewState({
          status: "error",
          message:
            err instanceof ApiError
              ? err.message
              : "This invite link is invalid or expired.",
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (previewState.status !== "ready") {
      setError("Invite name is missing. Ask your college to re-invite you.");
      return;
    }

    const parsed = acceptInviteSchema.safeParse({
      token,
      password,
      privacyAccepted: accepted ? true : false,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details");
      return;
    }

    setPending(true);
    try {
      const data = await api.post<AuthSessionResponse>(
        "/api/invite/accept",
        parsed.data,
      );
      setStudent(data.student);
      toast.success("Welcome to AwareCampus");
      router.replace(postAuthDestination(data.student));
      router.refresh();
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to accept this invitation.";
      setError(message);
      toast.error(message);
    } finally {
      setPending(false);
    }
  }

  if (!token || token.length < 32) {
    return (
      <p className="text-[14px] text-body" role="alert">
        This invite link is missing or invalid. Ask your college to resend it, or{" "}
        <Link href="/register" className="font-medium text-verdant hover:underline">
          register
        </Link>
        .
      </p>
    );
  }

  if (previewState.status === "loading") {
    return <p className="text-[14px] text-subtle">Loading your invite…</p>;
  }

  if (previewState.status === "error") {
    return (
      <p className="text-[14px] text-body" role="alert">
        {previewState.message} Ask your college to resend the invite, or{" "}
        <Link href="/register" className="font-medium text-verdant hover:underline">
          register
        </Link>
        .
      </p>
    );
  }

  if (previewState.status === "missing_name") {
    return (
      <div className="flex flex-col gap-3" role="alert">
        <p className="text-[14px] text-body">
          Your invite is missing a name from the college spreadsheet. Ask your
          college to upload again with a <span className="font-medium">fullName</span>{" "}
          column, then use the new invite link.
        </p>
        {previewState.preview.email ? (
          <p className="text-[13px] text-subtle">{previewState.preview.email}</p>
        ) : null}
      </div>
    );
  }

  const { preview } = previewState;
  const lockedName = preview.fullName!.trim();

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      {preview.collegeName ? (
        <p className="text-[14px] text-body">
          Invited by{" "}
          <span className="font-medium text-ink">{preview.collegeName}</span>
          {preview.email ? (
            <>
              {" "}
              · <span className="text-subtle">{preview.email}</span>
            </>
          ) : null}
        </p>
      ) : null}

      <div className="flex flex-col gap-2">
        <Label className="text-[14px] text-ink">Full name</Label>
        <div
          className={cn(
            fieldClass,
            "flex items-center justify-between gap-3 bg-muted/60 text-ink",
          )}
          aria-readonly="true"
        >
          <span className="truncate font-medium">{lockedName}</span>
          <span className="inline-flex items-center gap-1 text-[12px] text-subtle">
            <Lock className="size-3.5" aria-hidden />
            From your college
          </span>
        </div>
        <p className="text-[13px] text-subtle">
          Name comes from your college&apos;s student list and can&apos;t be
          changed here.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password" className="text-[14px] text-ink">
          Create password
        </Label>
        <PasswordInput
          id="password"
          name="password"
          required
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a strong password"
          className={fieldClass}
          aria-describedby="invite-password-requirements"
          disabled={pending}
        />
        <div className="flex gap-1.5 pt-1">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors",
                password.length === 0
                  ? "bg-border"
                  : i < strength
                    ? strength < 4
                      ? "bg-apricot"
                      : "bg-verdant"
                    : "bg-border",
              )}
            />
          ))}
        </div>
        <ul
          id="invite-password-requirements"
          className="mt-1 flex flex-col gap-1.5"
          aria-label="Password requirements"
        >
          {passwordRules.map((rule) => {
            const met = rule.test(password);
            return (
              <li
                key={rule.id}
                className={cn(
                  "flex items-center gap-2 text-[13px] transition-colors",
                  met ? "text-verdant" : "text-subtle",
                )}
              >
                <span
                  className={cn(
                    "grid size-4 shrink-0 place-items-center rounded-full border",
                    met
                      ? "border-verdant bg-verdant text-white"
                      : "border-border bg-card",
                  )}
                  aria-hidden
                >
                  {met ? <Check className="size-2.5" strokeWidth={3} /> : null}
                </span>
                <span>
                  {rule.label}
                  <span className="sr-only">
                    {met ? " — met" : " — not met yet"}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex items-start gap-3">
        <button
          type="button"
          id="privacy"
          role="checkbox"
          aria-checked={accepted}
          disabled={pending}
          onClick={() => setAccepted((v) => !v)}
          className={cn(
            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-[4px] border border-input transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
            accepted && "border-primary bg-primary text-primary-foreground",
          )}
        >
          {accepted ? <Check className="size-3.5" strokeWidth={3} /> : null}
        </button>
        <label
          htmlFor="privacy"
          className="cursor-pointer text-[14px] leading-relaxed font-normal text-body"
        >
          I&apos;ve read the{" "}
          <Link
            href="/privacy"
            className="font-medium text-verdant hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            privacy page
          </Link>
          .
        </label>
      </div>

      {error ? (
        <p className="text-[13px] text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <Button
        type="submit"
        className="h-12 min-h-12 rounded-xl text-[15px]"
        disabled={pending || !accepted || strength < 4}
      >
        {pending ? "Creating account…" : "Accept invite & continue"}
      </Button>
    </form>
  );
}
