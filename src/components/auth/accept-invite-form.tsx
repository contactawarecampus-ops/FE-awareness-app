"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/components/auth/auth-provider";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api/client";
import type { AuthSessionResponse } from "@/lib/api/types";
import { postAuthDestination } from "@/lib/auth/routing";
import { acceptInviteSchema } from "@/lib/security/validation";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

type InvitePreview = {
  email: string;
  fullName: string | null;
  collegeName: string;
};

export function AcceptInviteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setStudent } = useAuth();
  const token = useMemo(
    () => searchParams.get("token")?.trim() ?? "",
    [searchParams],
  );
  const [accepted, setAccepted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<InvitePreview | null>(null);
  const [fullName, setFullName] = useState("");

  useEffect(() => {
    if (!token || token.length < 32) return;
    let cancelled = false;
    void (async () => {
      try {
        const data = await api.get<InvitePreview>(
          `/api/invite/preview?token=${encodeURIComponent(token)}`,
        );
        if (cancelled) return;
        setPreview(data);
        if (data.fullName?.trim()) {
          setFullName(data.fullName.trim());
        }
      } catch {
        // Accept submit still validates the token
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.currentTarget);
    const parsed = acceptInviteSchema.safeParse({
      token,
      fullName: form.get("name"),
      password: form.get("password"),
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

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      {preview?.collegeName ? (
        <p className="text-[14px] text-body">
          Invited by <span className="font-medium text-ink">{preview.collegeName}</span>
          {preview.email ? (
            <>
              {" "}
              · <span className="text-subtle">{preview.email}</span>
            </>
          ) : null}
        </p>
      ) : null}

      <div className="flex flex-col gap-2">
        <Label htmlFor="name" className="text-[14px] text-ink">
          Full name
        </Label>
        <Input
          id="name"
          name="name"
          required
          autoComplete="name"
          className={fieldClass}
          disabled={pending}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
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
          className={fieldClass}
          disabled={pending}
        />
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="privacy"
          checked={accepted}
          onCheckedChange={(v) => setAccepted(v === true)}
          className="mt-0.5 size-5 shrink-0"
          disabled={pending}
        />
        <label
          htmlFor="privacy"
          className="text-[14px] leading-relaxed font-normal text-body"
        >
          I&apos;ve read the{" "}
          <Link href="/privacy" className="font-medium text-verdant hover:underline">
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
        disabled={pending || !accepted}
      >
        {pending ? "Creating account…" : "Accept invite & continue"}
      </Button>
    </form>
  );
}
