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
import { DISPLAY_LANGUAGES } from "@/lib/display-languages";

const departments = ["B.Sc Nursing", "B.Com", "B.E", "B.A", "Other"];
const years = ["Year 1", "Year 2", "Year 3", "Year 4"];

export function LanguageOnboardingForm() {
  const router = useRouter();
  const { setStudent } = useAuth();
  const [language, setLanguage] = useState("en");
  const [department, setDepartment] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [pending, setPending] = useState(false);

  async function onContinue() {
    setPending(true);
    try {
      const student = await api.patch<PublicStudent>(
        "/api/bff/student/preferences",
        {
          // Only English is live; other catalogue entries are coming soon.
          language: "en",
          department: department || null,
          year: year || null,
        },
      );
      setStudent(student);
      router.replace("/dashboard");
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
          <Select
            value={language}
            onValueChange={(value) => {
              if (value) setLanguage(value);
            }}
          >
            <SelectTrigger className="h-12 min-h-12 w-full rounded-xl border-border bg-card px-4 text-[15px]">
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
            Used only for anonymous reports — never to identify you.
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
