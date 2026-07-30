import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COLLEGE_NAME, COURSE_TITLE, STUDENT } from "@/lib/data";

const VALID_CERT = {
  code: "KW-2026-000001",
  name: `${STUDENT.firstName} ${STUDENT.lastName}`,
  college: COLLEGE_NAME,
  course: COURSE_TITLE,
  completedOn: "29 July 2026",
  modules: "4 / 4",
};

type PageProps = {
  params: Promise<{ code: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params;
  const valid = code.toUpperCase() === VALID_CERT.code;

  return {
    title: valid ? "Certificate verified" : "Certificate not found",
    description: valid
      ? `Verified AwareCampus certificate for ${VALID_CERT.name}.`
      : "This certificate code could not be verified.",
  };
}

export default async function VerifyPage({ params }: PageProps) {
  const { code } = await params;
  const normalized = code.toUpperCase();
  const valid = normalized === VALID_CERT.code;

  if (!valid) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
        <div className="grid size-14 place-items-center rounded-full bg-apricot-soft text-apricot-fg">
          <XCircle className="size-7" />
        </div>
        <h1 className="font-display text-[32px] text-ink">
          Certificate not found
        </h1>
        <p className="text-[15px] leading-relaxed text-body">
          We couldn&apos;t verify code{" "}
          <span className="font-mono font-medium text-ink">{normalized}</span>.
          Check the code on the certificate and try again.
        </p>
        <Button variant="outline" className="h-12 min-h-12 rounded-xl" render={<Link href="/" />} nativeButton={false}>Back to home</Button>
      </div>
    );
  }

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
            {VALID_CERT.code}
          </span>
        </div>
        <dl className="flex flex-col gap-0">
          <CertRow label="Student" value={VALID_CERT.name} />
          <CertRow label="Institution" value={VALID_CERT.college} />
          <CertRow label="Course" value={VALID_CERT.course} />
          <CertRow label="Modules completed" value={VALID_CERT.modules} />
          <CertRow label="Completed on" value={VALID_CERT.completedOn} last />
        </dl>
      </div>

      <p className="mt-6 text-center text-[13px] leading-relaxed text-subtle">
        AwareCampus certificates are issued only upon full course completion.
        They do not indicate HIV status, test results, or any health
        information.
      </p>

      <div className="mt-6 flex justify-center">
        <Button variant="outline" className="h-12 min-h-12 rounded-xl" render={<Link href="/" />} nativeButton={false}>Back to home</Button>
      </div>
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
      className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 ${last ? "" : "border-b border-border"}`}
    >
      <dt className="text-[13px] font-medium text-subtle">{label}</dt>
      <dd className="text-[15px] font-medium text-ink sm:text-right">{value}</dd>
    </div>
  );
}
