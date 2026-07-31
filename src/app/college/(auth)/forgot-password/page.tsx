import type { Metadata } from "next";
import { CollegeForgotPasswordForm } from "@/components/college/college-forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot college password",
  description: "Reset your AwareCampus college staff password.",
};

export default function CollegeForgotPasswordPage() {
  return (
    <div className="flex flex-1 flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-[32px] leading-tight text-ink sm:text-[36px]">
          Reset college password
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          Enter the work email you used when registering your college.
        </p>
      </div>
      <CollegeForgotPasswordForm />
    </div>
  );
}
