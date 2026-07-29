"use client";

import { Download, Trash2 } from "lucide-react";
import { PrivacyChip } from "@/components/brand/privacy-chip";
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
import { PRIVACY_NEVER, STUDENT } from "@/lib/data";
import { toast } from "sonner";

export default function ProfilePage() {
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

      <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name" id="firstName" defaultValue={STUDENT.firstName} />
          <Field label="Last name" id="lastName" defaultValue={STUDENT.lastName} />
        </div>
        <Field
          label="College email"
          id="email"
          type="email"
          defaultValue={STUDENT.email}
        />
        <div className="flex flex-col gap-2">
          <Label htmlFor="language">Preferred language</Label>
          <Select defaultValue="en">
            <SelectTrigger id="language" className="min-h-12 rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="kn">ಕನ್ನಡ (Kannada)</SelectItem>
              <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Field
          label="Department"
          id="department"
          defaultValue={STUDENT.department}
        />
        <Field label="Year" id="year" defaultValue={STUDENT.year} />

        <Button type="submit" className="h-12 rounded-xl text-[15px]">
          Save changes
        </Button>
      </form>

      <section className="rounded-2xl border border-privacy/25 bg-privacy-soft p-5">
        <h2 className="mb-3 text-sm font-semibold text-privacy-fg">
          We never collect
        </h2>
        <ul className="flex flex-wrap gap-2">
          {PRIVACY_NEVER.map((item) => (
            <li
              key={item}
              className="rounded-full bg-white/80 px-3 py-1.5 text-[12.5px] font-medium text-privacy-fg"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3 border-t border-border pt-6">
        <h2 className="text-[13px] font-semibold uppercase tracking-wide text-subtle">
          Data control
        </h2>
        <Button
          variant="outline"
          className="h-12 justify-start rounded-xl text-[15px]"
          onClick={() => toast.success("Export started — check your email")}
        >
          <Download data-icon="inline-start" />
          Export my data
        </Button>
        <Button
          variant="destructive"
          className="h-12 justify-start rounded-xl text-[15px]"
          onClick={() =>
            toast("Account deletion requires email confirmation", {
              description: "We sent a link to your college email.",
            })
          }
        >
          <Trash2 data-icon="inline-start" />
          Delete my account
        </Button>
        <p className="text-[13px] leading-relaxed text-subtle">
          Deleting removes your progress and certificate. Anonymous questions
          you asked cannot be linked back to you and are not deleted.
        </p>
      </section>
    </div>
  );
}

function Field({
  label,
  id,
  defaultValue,
  type = "text",
}: {
  label: string;
  id: string;
  defaultValue: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        defaultValue={defaultValue}
        className="min-h-12 rounded-xl"
      />
    </div>
  );
}
