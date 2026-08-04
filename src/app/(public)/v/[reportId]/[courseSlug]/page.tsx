import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, FileText, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { backendFetch } from "@/lib/server/backend";

type PageProps = {
  params: Promise<{ reportId: string; courseSlug: string }>;
};

type VerifyResponse = {
  valid: true;
  reportId: string;
  collegeName: string;
  courseTitle: string;
  courseSlug: string;
  academicYear: string;
  platform: string;
  statement: string;
  disclaimer: string;
};

const REPORT_ID_PATTERN = /^AC-\d{4}-\d{4}$/i;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { reportId } = await params;
  const id = reportId.trim().toUpperCase();
  if (!REPORT_ID_PATTERN.test(id)) {
    return { title: "Report not found" };
  }
  return {
    title: "Outcome report verification",
    description: `Verify AwareCampus outcome report ${id}`,
  };
}

export default async function VerifyOutcomeReportPage({ params }: PageProps) {
  const { reportId, courseSlug } = await params;
  const id = reportId.trim().toUpperCase();
  const slug = courseSlug.trim().toLowerCase();

  if (!REPORT_ID_PATTERN.test(id) || !SLUG_PATTERN.test(slug)) {
    return <NotFound reportId={id} />;
  }

  const result = await backendFetch<VerifyResponse>(
    `/public/outcome-reports/${encodeURIComponent(id)}/${encodeURIComponent(slug)}`,
  );

  if (!result.ok) {
    return <NotFound reportId={id} />;
  }

  const report = result.data;

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="grid size-14 place-items-center rounded-full bg-mint text-verdant">
          <BadgeCheck className="size-7" />
        </div>
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-verdant">
          Verified outcome report
        </span>
        <h1 className="font-display text-[32px] leading-tight text-ink sm:text-[36px]">
          This report ID is authentic.
        </h1>
        <p className="max-w-[42ch] text-[14px] leading-relaxed text-body">
          {report.statement}
        </p>
      </div>

      <div className="mt-8 flex flex-col overflow-hidden rounded-[20px] border border-border bg-card">
        <div className="border-b border-border bg-mint px-6 py-5">
          <div className="flex items-center gap-2 text-verdant">
            <FileText className="size-4" />
            <span className="font-mono text-[13px] font-medium">
              {report.reportId}
            </span>
          </div>
        </div>
        <dl className="flex flex-col">
          <Row label="Institution" value={report.collegeName} />
          <Row label="Programme course" value={report.courseTitle} />
          <Row label="Academic year" value={report.academicYear} />
          <Row label="Issued via" value={report.platform} last />
        </dl>
      </div>

      <p className="mt-6 text-center text-[12.5px] leading-relaxed text-subtle">
        {report.disclaimer}
      </p>

      <div className="mt-8 flex justify-center">
        <Button render={<Link href="/" />} nativeButton={false}>
          Back to AwareCampus
        </Button>
      </div>
    </div>
  );
}

function Row({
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
      className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-baseline sm:justify-between ${
        last ? "" : "border-b border-border"
      }`}
    >
      <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-subtle">
        {label}
      </dt>
      <dd className="text-[14px] font-medium text-ink sm:text-right">{value}</dd>
    </div>
  );
}

function NotFound({ reportId }: { reportId: string }) {
  return (
    <div className="mx-auto max-w-lg px-4 py-12 text-center sm:px-6 lg:py-16">
      <div className="mx-auto grid size-14 place-items-center rounded-full bg-apricot-soft text-apricot-fg">
        <XCircle className="size-7" />
      </div>
      <h1 className="mt-4 font-display text-[28px] text-ink">
        Report not found
      </h1>
      <p className="mt-2 text-[14px] text-body">
        We couldn&apos;t verify report{" "}
        <span className="font-mono font-medium">{reportId || "—"}</span>. Check
        the ID on the PDF, or ask the issuing institution for a fresh export.
      </p>
      <div className="mt-8 flex justify-center">
        <Button render={<Link href="/" />} nativeButton={false}>
          Back to AwareCampus
        </Button>
      </div>
    </div>
  );
}
