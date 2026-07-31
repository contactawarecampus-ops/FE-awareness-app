import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Choose a new password",
  description: "Set a new AwareCampus password using your email reset link.",
};

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}
