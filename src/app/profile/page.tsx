"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { useAuth } from "@/components/auth/auth-provider";
import { PrivacyChip } from "@/components/brand/privacy-chip";
import { PrivacyDataControls } from "@/components/privacy/privacy-data-controls";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api, ApiError } from "@/lib/api/client";
import type { PublicStudent } from "@/lib/api/types";
import { DISPLAY_LANGUAGES } from "@/lib/display-languages";
import { profileSchema } from "@/lib/security/validation";

type ProfileResponse = PublicStudent & {
  emailEditable: boolean;
  privacyNever: string[];
};

export default function ProfilePage() {
  const { student, setStudent, logout } = useAuth();
  const [profile, setProfile] = useState<ProfileResponse | null>(null);
  const [language, setLanguage] = useState("en");
  const [pending, setPending] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await api.get<ProfileResponse>("/api/bff/student/profile");
        if (!cancelled) {
          setProfile(data);
          setLanguage("en");
          setStudent(data);
        }
      } catch (err) {
        toast.error(
          err instanceof ApiError ? err.message : "Could not load profile",
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [setStudent]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!profile) return;

    const form = new FormData(e.currentTarget);
    const parsed = profileSchema.safeParse({
      firstName: form.get("firstName"),
      lastName: form.get("lastName"),
      // Only English is live; other catalogue entries are coming soon.
      language: "en",
      department: String(form.get("department") ?? "").trim() || null,
      year: String(form.get("year") ?? "").trim() || null,
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Check your details");
      return;
    }

    setPending(true);
    try {
      const updated = await api.patch<PublicStudent>(
        "/api/bff/student/profile",
        parsed.data,
      );
      setStudent(updated);
      setProfile((prev) => (prev ? { ...prev, ...updated } : prev));
      toast.success("Profile saved");
    } catch (err) {
      toast.error(
        err instanceof ApiError ? err.message : "Could not save profile",
      );
    } finally {
      setPending(false);
    }
  }

  if (loading || !profile) {
    return (
      <div className="h-64 animate-pulse rounded-2xl bg-muted" aria-busy />
    );
  }

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-8">
      <header className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[32px]">
            Your account
          </h1>
          <PrivacyChip label="Private to you" />
        </div>
        <p className="text-[15px] leading-relaxed text-body">
          Account details for your certificate and course progress. We never ask
          for health information.
        </p>
      </header>

      <form className="flex flex-col gap-5" onSubmit={onSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="First name"
            id="firstName"
            name="firstName"
            defaultValue={profile.firstName}
            disabled={pending}
          />
          <Field
            label="Last name"
            id="lastName"
            name="lastName"
            defaultValue={profile.lastName}
            disabled={pending}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={profile.email}
            readOnly
            className="min-h-12 rounded-xl bg-muted"
          />
          <p className="text-[12.5px] text-subtle">
            Email is tied to your college and cannot be changed here.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="language">Preferred language</Label>
          <Select
            value={language}
            onValueChange={(value) => {
              if (value) setLanguage(value);
            }}
          >
            <SelectTrigger id="language" className="min-h-12 rounded-xl">
              <SelectValue placeholder="Select language">
                {DISPLAY_LANGUAGES.find((lang) => lang.code === language)
                  ?.label ?? "Select language"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {DISPLAY_LANGUAGES.map((lang) => (
                <SelectItem
                  key={lang.code}
                  value={lang.code}
                  disabled={!lang.current}
                  className="py-2.5"
                >
                  <span className="flex w-full min-w-0 items-center justify-between gap-3">
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-[14px] text-ink">{lang.label}</span>
                      {lang.native !== lang.label ? (
                        <span className="text-[12px] text-subtle">
                          {lang.native}
                        </span>
                      ) : null}
                    </span>
                    {lang.current ? (
                      <span className="shrink-0 text-[11px] font-medium text-verdant">
                        Available
                      </span>
                    ) : (
                      <span className="shrink-0 text-[11px] font-medium text-subtle">
                        Coming soon
                      </span>
                    )}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Field
          label="Department"
          id="department"
          name="department"
          defaultValue={profile.department ?? ""}
          disabled={pending}
        />
        <Field
          label="Year"
          id="year"
          name="year"
          defaultValue={profile.year ?? ""}
          disabled={pending}
        />

        <Button
          type="submit"
          disabled={pending}
          className="h-12 rounded-xl text-[15px]"
        >
          {pending ? "Saving…" : "Save changes"}
        </Button>
      </form>

      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-[15px] font-semibold text-ink">Certificate</h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-subtle">
          After you pass the final assessment, your verifiable certificate lives
          here.
        </p>
        <Button
          className="mt-4 h-12 w-full rounded-xl text-[15px]"
          render={<Link href="/certificate" />}
          nativeButton={false}
        >
          View certificate
        </Button>
      </section>

      <section className="rounded-2xl border border-privacy/25 bg-privacy-soft p-5">
        <h2 className="mb-3 text-sm font-semibold text-privacy-fg">
          We never collect
        </h2>
        <ul className="flex flex-wrap gap-2">
          {profile.privacyNever.map((item) => (
            <li
              key={item}
              className="rounded-full bg-white/80 px-3 py-1.5 text-[12.5px] font-medium text-privacy-fg"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section
        id="data-controls"
        className="rounded-2xl border border-border bg-mint p-5"
      >
        <h2 className="text-[15px] font-semibold text-ink">Your data, your call</h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-subtle">
          Export everything we hold about you, or permanently delete your
          account and learning history.
        </p>
        <PrivacyDataControls className="mt-4" variant="section" />
      </section>

      <Button
        type="button"
        variant="outline"
        className="h-12 rounded-xl"
        onClick={() => void logout().then(() => {
          window.location.href = "/login";
        })}
      >
        Sign out
      </Button>

      {!student ? null : null}
    </div>
  );
}

function Field({
  label,
  id,
  name,
  defaultValue,
  disabled,
}: {
  label: string;
  id: string;
  name: string;
  defaultValue: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={name}
        defaultValue={defaultValue}
        disabled={disabled}
        className="min-h-12 rounded-xl"
      />
    </div>
  );
}
