"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 min-h-12 rounded-xl border-border bg-card px-4 text-[15px]";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
        <div className="grid size-14 place-items-center rounded-full bg-mint text-verdant">
          <Check className="size-7" />
        </div>
        <h1 className="font-display text-[32px] text-ink">Message sent.</h1>
        <p className="text-[15px] leading-relaxed text-body">
          We&apos;ll reply within two working days. For urgent pilot questions,
          email{" "}
          <a
            href="mailto:campus@awarecampus.in"
            className="font-medium text-verdant hover:underline"
          >
            campus@awarecampus.in
          </a>
          .
        </p>
        <Button variant="outline" className="h-12 min-h-12 rounded-xl" render={<Link href="/" />} nativeButton={false}>Back to home</Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col gap-4">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-subtle">
          For colleges
        </span>
        <h1 className="font-display text-[36px] leading-tight text-ink sm:text-[40px]">
          Run the pilot this term.
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          Tell us about your institution and we&apos;ll set up a 20-minute
          walkthrough — no procurement maze required.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className="text-[14px] text-ink">
            Your name
          </Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Dr. Priya Sharma"
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="college" className="text-[14px] text-ink">
            College / institution
          </Label>
          <Input
            id="college"
            name="college"
            required
            placeholder="Demo College of Karnataka"
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-[14px] text-ink">
            Work email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="dean@college.edu"
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="message" className="text-[14px] text-ink">
            Message
          </Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={4}
            placeholder="We'd like to pilot AwareCampus with our nursing cohort this semester…"
            className={cn(fieldClass, "min-h-[120px] py-3")}
          />
        </div>

        <Button
          type="submit"
          className="mt-1 h-12 min-h-12 rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]"
        >
          Send message
          <ArrowRight data-icon="inline-end" />
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] text-subtle">
        Prefer email?{" "}
        <a
          href="mailto:campus@awarecampus.in"
          className="font-medium text-verdant hover:underline"
        >
          campus@awarecampus.in
        </a>
      </p>
    </div>
  );
}
