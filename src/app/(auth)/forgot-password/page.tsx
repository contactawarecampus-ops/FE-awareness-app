import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your AwareCampus password via college email.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
