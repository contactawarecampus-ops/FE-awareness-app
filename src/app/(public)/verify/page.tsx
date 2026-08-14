import type { Metadata } from "next";
import { VerifyCertificateForm } from "@/components/certificate/verify-certificate-form";
import { PageIntro } from "@/components/landing/page-intro";

export const metadata: Metadata = {
  title: "Verify a certificate",
  description:
    "Confirm an AwareCampus certificate is genuine by entering the code printed on it.",
};

export default function VerifyLandingPage() {
  return (
    <div className="mx-auto max-w-lg px-5 py-14 sm:px-8 sm:py-20">
      <PageIntro kicker="Certificate verification" title="Verify a certificate">
        <p>
          Enter the code from an AwareCampus certificate to confirm it was
          issued after full course completion.
        </p>
      </PageIntro>

      <div className="mt-10">
        <VerifyCertificateForm />
      </div>
    </div>
  );
}
