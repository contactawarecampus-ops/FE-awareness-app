import type { Metadata } from "next";
import { LanguageOnboardingForm } from "@/components/onboarding/language-onboarding-form";

export const metadata: Metadata = {
  title: "Your preferences",
  description: "Choose language and optional department or year for AwareCampus.",
};

export default function OnboardingLanguagePage() {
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
          Tell us a little about you
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          These optional details help personalise your experience and improve
          anonymous programme reports. Your answers always remain private.
        </p>
      </div>

      <LanguageOnboardingForm />
    </div>
  );
}
