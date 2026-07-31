import type { Metadata } from "next";
import { CollegeResetPasswordForm } from "@/components/college/college-reset-password-form";

export const metadata: Metadata = {
  title: "Set college password",
  description: "Choose a password for your AwareCampus college staff account.",
};

export default function CollegeResetPasswordPage() {
  return <CollegeResetPasswordForm />;
}
