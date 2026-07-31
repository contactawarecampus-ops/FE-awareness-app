import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create account",
  description: "Register with your college email for AwareCampus.",
};

export default function RegisterPage() {
  return (
    <div className="flex flex-1 flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-[32px] leading-tight text-ink sm:text-[36px]">
          Create your account
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          Free through your partner college. Use your college email to get
          started.
        </p>
      </div>

      <RegisterForm />

      <p className="text-center text-[15px] text-body">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-verdant hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
