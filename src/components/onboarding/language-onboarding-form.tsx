"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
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
import { cn } from "@/lib/utils";

const departments = ["B.Sc Nursing", "B.Com", "B.E", "B.A", "Other"];
const years = ["Year 1", "Year 2", "Year 3", "Year 4"];

export function LanguageOnboardingForm() {
  const router = useRouter();
  const { setStudent } = useAuth();
  const [language, setLanguage] = useState<"en">("en");
  const [department, setDepartment] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [pending, setPending] = useState(false);

  async function onContinue() {
    setPending(true);
    try {
      const student = await api.patch<PublicStudent>(
        "/api/bff/student/preferences",
        {
          language,
          department: department || null,
          year: year || null,
        },
      );
      setStudent(student);
      router.replace("/learn");
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof ApiError
          ? err.message
          : "Could not save your preferences",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <div className="mt-8 flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <Label className="text-[14px] text-ink">Language</Label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <LanguageOption
              selected={language === "en"}
              onSelect={() => setLanguage("en")}
              title="English"
              subtitle="English"
            />
            <LanguageOption
              selected={false}
              onSelect={() => {}}
              title="Kannada"
              subtitle="ಕನ್ನಡ"
              native
              comingSoon
            />
            <LanguageOption
              selected={false}
              onSelect={() => {}}
              title="Hindi"
              subtitle="हिन्दी"
              native
              comingSoon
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
              {departments.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-3">
          <Label className="text-[14px] text-ink">
            Year <span className="font-normal text-subtle">(optional)</span>
          </Label>
          <Select value={year} onValueChange={(value) => setYear(value ?? "")}>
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
        <Button
          type="button"
          disabled={pending}
          onClick={onContinue}
          className="h-12 min-h-12 w-full rounded-xl text-[15px] shadow-[0_4px_16px_rgba(27,107,87,0.26)]"
        >
          {pending ? "Saving…" : "Continue"}
          {!pending ? <ArrowRight data-icon="inline-end" /> : null}
        </Button>
      </div>
    </>
  );
}

function LanguageOption({
  selected,
  onSelect,
  title,
  subtitle,
  native = false,
  comingSoon = false,
}: {
  selected: boolean;
  onSelect: () => void;
  title: string;
  subtitle: string;
  native?: boolean;
  comingSoon?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={comingSoon}
      aria-disabled={comingSoon || undefined}
      className={cn(
        "flex min-h-12 flex-col items-start gap-0.5 rounded-xl border px-4 py-3.5 text-left transition-colors",
        comingSoon
          ? "cursor-not-allowed border-border bg-card opacity-70"
          : selected
            ? "border-verdant bg-mint"
            : "border-border bg-card hover:border-verdant/30",
      )}
    >
      <span className="text-[16px] font-semibold text-ink">{title}</span>
      <span
        className={cn(
          "text-[13px] text-subtle",
          native && "font-kannada",
        )}
      >
        {subtitle}
      </span>
      {comingSoon ? (
        <span className="mt-0.5 text-[11px] font-medium text-subtle">
          Coming soon
        </span>
      ) : selected ? (
        <span className="mt-0.5 text-[11px] font-medium text-verdant">
          Current
        </span>
      ) : null}
    </button>
  );
}
