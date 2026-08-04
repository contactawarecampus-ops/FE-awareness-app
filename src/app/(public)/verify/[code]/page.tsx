import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, XCircle } from "lucide-react";
import { VerifyCertificateForm } from "@/components/certificate/verify-certificate-form";
import { Button } from "@/components/ui/button";
import { CERT_CODE_PATTERN } from "@/lib/security/constants";
import { backendFetch } from "@/lib/server/backend";

type PageProps = {
  params: Promise<{ code: string }>;
};

type VerifyResponse = {
  valid: true;
  code: string;
  studentName: string;
  college: string;
  course: string;
  modulesLabel: string;
  completedOn: string;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { code } = await params;
  const normalized = code.trim().toUpperCase();
  if (!CERT_CODE_PATTERN.test(normalized)) {
    return { title: "Certificate not found" };
  }
  return {
    title: "Certificate verification",
    description: `Verify AwareCampus certificate ${normalized}`,
  };
}

export default async function VerifyPage({ params }: PageProps) {
  const { code } = await params;
  const normalized = code.trim().toUpperCase();

  if (!CERT_CODE_PATTERN.test(normalized)) {
    return <NotFound code={normalized} />;
  }

  const result = await backendFetch<VerifyResponse>(
    `/public/certificates/${normalized}`,
  );

  if (!result.ok) {
    return <NotFound code={normalized} />;
  }

  const cert = result.data;

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="grid size-14 place-items-center rounded-full bg-mint text-verdant">
          <BadgeCheck className="size-7" />
        </div>
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-verdant">
          Verified certificate
        </span>
        <h1 className="font-display text-[36px] leading-tight text-ink sm:text-[40px]">
          This certificate is genuine.
        </h1>
      </div>

      <div className="mt-8 flex flex-col gap-0 overflow-hidden rounded-[20px] border border-border bg-card">
        <div className="border-b border-border bg-mint px-6 py-5">
          <span className="font-mono text-[13px] font-medium text-verdant">
            {cert.code}
          </span>
        </div>
        <dl className="flex flex-col gap-0">
          <CertRow label="Student" value={cert.studentName} />
          <CertRow label="Institution" value={cert.college} />
          <CertRow label="Course" value={cert.course} />
          <CertRow label="Modules completed" value={cert.modulesLabel} />
          <CertRow label="Completed on" value={cert.completedOn} last />
        </dl>
      </div>

      <p className="mt-6 text-center text-[13px] leading-relaxed text-subtle">
        AwareCampus certificates are issued only upon full course completion.
        They do not indicate HIV status, test results, or any health
        information.
      </p>

      <div className="mt-6 flex justify-center">
        <Button
          variant="outline"
          className="h-12 min-h-12 rounded-xl"
          render={<Link href="/" />}
          nativeButton={false}
        >
          Back to home
        </Button>
      </div>
    </div>
  );
}

function NotFound({ code }: { code: string }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
      <div className="grid size-14 place-items-center rounded-full bg-apricot-soft text-apricot-fg">
        <XCircle className="size-7" />
      </div>
      <h1 className="font-display text-[32px] text-ink">Certificate not found</h1>
      <p className="text-[15px] leading-relaxed text-body">
        We couldn&apos;t verify code{" "}
        <span className="font-mono font-medium text-ink">{code}</span>. Check
        the code on the certificate and try again.
      </p>
      <div className="w-full rounded-[20px] border border-border bg-card p-5 text-left sm:p-6">
        <VerifyCertificateForm initialCode="" />
      </div>
      <Button
        variant="outline"
        className="h-12 min-h-12 rounded-xl"
        render={<Link href="/" />}
        nativeButton={false}
      >
        Back to home
      </Button>
    </div>
  );
}

function CertRow({
  label,
  value,
  last = false,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <div
      className={`flex items-baseline justify-between gap-4 px-6 py-4 ${last ? "" : "border-b border-border"}`}
    >
      <dt className="text-[13px] text-subtle">{label}</dt>
      <dd className="text-right text-[14px] font-medium text-ink">{value}</dd>
    </div>
  );
}
