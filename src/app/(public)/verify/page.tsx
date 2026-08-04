import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";
import { VerifyCertificateForm } from "@/components/certificate/verify-certificate-form";

export const metadata: Metadata = {
  title: "Verify a certificate",
  description:
    "Confirm an AwareCampus certificate is genuine by entering the code printed on it.",
};

export default function VerifyLandingPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="grid size-14 place-items-center rounded-full bg-mint text-verdant">
          <BadgeCheck className="size-7" />
        </div>
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-verdant">
          Certificate verification
        </span>
        <h1 className="font-display text-[36px] leading-tight text-ink sm:text-[40px]">
          Verify a certificate
        </h1>
        <p className="max-w-md text-[15px] leading-relaxed text-body">
          Enter the code from an AwareCampus certificate to confirm it was
          issued after full course completion.
        </p>
      </div>

      <div className="mt-8 rounded-[20px] border border-border bg-card p-5 sm:p-6">
        <VerifyCertificateForm />
      </div>
    </div>
  );
}
