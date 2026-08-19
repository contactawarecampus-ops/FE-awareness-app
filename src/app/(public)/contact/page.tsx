"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { api, ApiError } from "@/lib/api/client";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";
import { cn } from "@/lib/utils";
import {
  contactMessageSchema,
  firstZodError,
} from "@/lib/security/validation";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-white px-4 text-[15px] text-black";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.currentTarget);
    const college = String(form.get("college") ?? "").trim();
    const parsed = contactMessageSchema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      college: college || undefined,
      message: form.get("message"),
    });

    if (!parsed.success) {
      setError(firstZodError(parsed.error));
      return;
    }

    setPending(true);
    try {
      await api.post<{ message: string; sent: boolean }>(
        "/api/contact",
        parsed.data,
      );
      setSubmitted(true);
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Unable to send your message. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-6 bg-white px-4 py-16 text-center text-black sm:px-6">
        <div className="grid size-14 place-items-center rounded-full bg-mint text-verdant">
          <Check className="size-7" />
        </div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-black">
          Message sent.
        </h1>
        <p className="text-[15px] leading-relaxed text-black/70">
          Thanks for writing in. We will reply to your email. You can also reach
          us directly at{" "}
          <a
            href={CONTACT_MAILTO}
            className="font-medium text-verdant hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <Button
          variant="outline"
          className="h-12 min-h-12 rounded-xl"
          render={<Link href="/" />}
          nativeButton={false}
        >
          Back to home
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg bg-white px-5 py-14 text-black sm:px-8 sm:py-20">
      <p className="text-sm font-bold uppercase tracking-[0.08em] text-verdant">
        Contact
      </p>
      <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
        Get in touch.
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-black/70">
        Questions about AwareCampus, privacy, or bringing the programme to your
        campus? Send a message and we will get back to you.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className="text-[14px] text-black">
            Your name
          </Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Your name"
            className={fieldClass}
            disabled={pending}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-[14px] text-black">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@college.edu"
            className={fieldClass}
            disabled={pending}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="college" className="text-[14px] text-black">
            College / institution{" "}
            <span className="font-normal text-black/45">(optional)</span>
          </Label>
          <Input
            id="college"
            name="college"
            placeholder="If you are writing from a college"
            className={fieldClass}
            disabled={pending}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="message" className="text-[14px] text-black">
            Message
          </Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="How can we help?"
            className={cn(fieldClass, "min-h-[140px] py-3")}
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
          className="mt-1 h-12 min-h-12 rounded-xl text-[15px]"
        >
          {pending ? "Sending…" : "Send message"}
          <ArrowRight data-icon="inline-end" />
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] text-black/55">
        Or email us at{" "}
        <a
          href={CONTACT_MAILTO}
          className="font-medium text-verdant hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        {" · "}
        <Link href="/for-colleges" className="font-medium text-verdant hover:underline">
          Register your college
        </Link>
      </p>
    </div>
  );
}
