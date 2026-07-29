"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const departments = [
  "B.Sc Nursing",
  "B.Com",
  "B.E",
  "B.A",
  "Other",
];

const years = ["Year 1", "Year 2", "Year 3", "Year 4"];

export default function OnboardingLanguagePage() {
  const [language, setLanguage] = useState<"en" | "kn">("en");
  const [department, setDepartment] = useState<string>("");
  const [year, setYear] = useState<string>("");

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between gap-4">
        <span className="text-[12px] font-medium text-subtle">Step 3 of 4</span>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`h-1 w-8 rounded-full ${step <= 3 ? "bg-verdant" : "bg-border"}`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h1 className="font-display text-[32px] leading-tight text-ink sm:text-[38px]">
          Choose your language
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          Lessons, quizzes, and anonymous Q&amp;A — in the language you&apos;re
          most comfortable with.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <Label className="text-[14px] text-ink">Language</Label>
          <div className="grid grid-cols-2 gap-3">
            <LanguageOption
              selected={language === "en"}
              onSelect={() => setLanguage("en")}
              title="English"
              subtitle="Default"
            />
            <LanguageOption
              selected={language === "kn"}
              onSelect={() => setLanguage("kn")}
              title="ಕನ್ನಡ"
              subtitle="Kannada"
              kannada
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Label className="text-[14px] text-ink">
            Department{" "}
            <span className="font-normal text-subtle">(optional)</span>
          </Label>
          <Select
            value={department}
            onValueChange={(value) => setDepartment(value ?? "")}
          >
            <SelectTrigger className="h-12 min-h-12 w-full rounded-xl border-border bg-card px-4 text-[15px]">
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-3">
          <Label className="text-[14px] text-ink">
            Year{" "}
            <span className="font-normal text-subtle">(optional)</span>
          </Label>
          <Select
            value={year}
            onValueChange={(value) => setYear(value ?? "")}
          >
            <SelectTrigger className="h-12 min-h-12 w-full rounded-xl border-border bg-card px-4 text-[15px]">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              {years.map((y) => (
                <SelectItem key={y} value={y}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-[13px] text-subtle">
            Used only for aggregate reporting — never to identify you.
          </p>
        </div>
      </div>

      <div className="mt-auto pt-10">
        <Button className="h-12 min-h-12 w-full rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]" render={<Link href="/learn" />} nativeButton={false}>
            Continue
            <ArrowRight data-icon="inline-end" />
          </Button>
      </div>
    </div>
  );
}

function LanguageOption({
  selected,
  onSelect,
  title,
  subtitle,
  kannada = false,
}: {
  selected: boolean;
  onSelect: () => void;
  title: string;
  subtitle: string;
  kannada?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex min-h-12 flex-col items-start gap-0.5 rounded-xl border px-4 py-3.5 text-left transition-colors",
        selected
          ? "border-verdant bg-mint"
          : "border-border bg-card hover:border-verdant/30",
      )}
    >
      <span
        className={cn(
          "text-[16px] font-semibold text-ink",
          kannada && "font-kannada",
        )}
      >
        {title}
      </span>
      <span className="text-[13px] text-subtle">{subtitle}</span>
    </button>
  );
}
