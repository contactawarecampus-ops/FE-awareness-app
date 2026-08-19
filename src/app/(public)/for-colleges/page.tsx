"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { CountryCodePicker } from "@/components/forms/country-code-picker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { api, ApiError } from "@/lib/api/client";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";
import {
  DEFAULT_DIAL_COUNTRY,
  type DialCountry,
} from "@/lib/countries/dial-codes";
import { cn } from "@/lib/utils";
import {
  firstZodError,
  registerCollegeSchema,
} from "@/lib/security/validation";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

export default function RegisterCollegePage() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [country, setCountry] = useState<DialCountry>(DEFAULT_DIAL_COUNTRY);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.currentTarget);
    const national = String(form.get("phoneNumber") ?? "")
      .trim()
      .replace(/[^\d]/g, "");
    const contactPhone = `${country.dial} ${national}`.trim();

    const parsed = registerCollegeSchema.safeParse({
      contactName: form.get("name"),
      collegeName: form.get("college"),
      workEmail: form.get("email"),
      contactPhone,
      message: form.get("message"),
    });

    if (!parsed.success) {
      setError(firstZodError(parsed.error));
      return;
    }

    setPending(true);
    try {
      await api.post<{ message: string; registered: boolean }>(
        "/api/college/register",
        parsed.data,
      );
      setSubmitted(true);
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to register. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
        <div className="grid size-14 place-items-center rounded-full bg-mint text-verdant">
          <Check className="size-7" />
        </div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink">
          College registered.
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          We will review your request and get in touch within two working days
          to activate your pilot. Once activated, you will receive an email to
          set your password. For urgent questions, email{" "}
          <a
            href={CONTACT_MAILTO}
            className="font-medium text-verdant hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="outline"
            className="h-12 min-h-12 rounded-xl"
            render={<Link href="/" />}
            nativeButton={false}
          >
            Back to home
          </Button>
          <Button
            className="h-12 min-h-12 rounded-xl"
            render={<Link href="/college/login" />}
            nativeButton={false}
          >
            Staff login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg bg-white px-5 py-14 text-black sm:px-8 sm:py-20">
      <div className="flex flex-col">
        <span className="text-sm font-bold uppercase tracking-[0.08em] text-verdant">
          For colleges
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-black sm:text-4xl">
          Bring AwareCampus to your college.
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-black/70">
          Register your institution for a free AwareCampus pilot. We will review
          and activate your college admin access. No procurement maze required.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className="text-[14px] text-black">
            Your name
          </Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Dr. Priya Sharma"
            className={fieldClass}
            disabled={pending}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="college" className="text-[14px] text-black">
            College / institution
          </Label>
          <Input
            id="college"
            name="college"
            required
            placeholder="Demo College of Karnataka"
            className={fieldClass}
            disabled={pending}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-[14px] text-black">
            Work email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="dean@college.edu"
            className={fieldClass}
            disabled={pending}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="phoneNumber" className="text-[14px] text-black">
            College contact number
          </Label>
          <div className="flex gap-2">
            <CountryCodePicker
              valueIso={country.iso}
              onChange={setCountry}
              disabled={pending}
            />
            <Input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              required
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="98765 43210"
              className={cn(fieldClass, "min-w-0 flex-1")}
              disabled={pending}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="message" className="text-[14px] text-black">
            Message
          </Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={4}
            placeholder="We'd like to pilot AwareCampus with our nursing cohort this semester…"
            className={cn(fieldClass, "min-h-[120px] py-3")}
            disabled={pending}
          />
        </div>

        {error ? (
          <p
            className="rounded-xl border border-apricot/40 bg-apricot-soft px-4 py-3 text-[13.5px] text-apricot-fg"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={pending}
          className="mt-1 h-12 min-h-12 rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]"
        >
          {pending ? "Registering…" : "Register your college"}
          <ArrowRight data-icon="inline-end" />
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] text-black/55">
        Already activated?{" "}
        <Link
          href="/college/login"
          className="font-medium text-verdant hover:underline"
        >
          Staff login
        </Link>
        {" · "}
        Need help? Email us on{" "}
        <a
          href={CONTACT_MAILTO}
          className="font-medium text-verdant hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}
