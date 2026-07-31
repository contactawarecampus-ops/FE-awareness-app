import Link from "next/link";
import { Award, Copy } from "lucide-react";
import { BrandLockup } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { redirectToLogin } from "@/lib/server/auth-redirect";
import { backendFetch } from "@/lib/server/backend";
import { getSessionToken } from "@/lib/server/session";

type CertificateResponse = {
  code: string;
  studentName: string;
  college: string;
  course: { id: string; title: string };
  scorePercent: number;
  modulesLabel: string;
  completedOn: string;
};

export default async function CertificatePage() {
  const token = await getSessionToken();
  if (!token) redirectToLogin("/certificate");

  const result = await backendFetch<CertificateResponse>(
    "/student/certificate",
    { token: token! },
  );

  if (!result.ok) {
    if (result.status === 401) {
      redirectToLogin("/certificate");
    }
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-display text-[32px] text-ink">
          Certificate not ready yet
        </h1>
        <p className="mt-3 text-[15px] text-body">
          Pass the final assessment (70%+) to earn your verifiable certificate.
        </p>
        <Button
          className="mt-6 h-12 rounded-xl"
          render={<Link href="/learn" />}
          nativeButton={false}
        >
          Back to course
        </Button>
      </div>
    );
  }

  const cert = result.data;

  return (
    <div className="min-h-dvh bg-canvas">
      <header className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <BrandLockup size="md" />
        <Button
          variant="outline"
          className="h-11 rounded-xl"
          render={<Link href="/learn" />}
          nativeButton={false}
        >
          Back to course
        </Button>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <section className="mb-8 flex flex-col items-center gap-4 py-6 text-center">
          <div className="grid size-16 place-items-center rounded-full bg-mint">
            <Award className="size-8 text-verdant" />
          </div>
          <h1 className="font-display text-[32px] leading-tight text-ink">
            You earned it.
          </h1>
          <p className="max-w-sm text-[15px] leading-relaxed text-body">
            {cert.studentName}, you completed {cert.course.title} with a score of{" "}
            {cert.scorePercent}%. Your certificate is ready to share or print.
          </p>
          <CertificateActions code={cert.code} />
        </section>

        <section className="mx-auto max-w-2xl rounded-[4px] border border-border bg-white p-8 shadow-[0_8px_40px_rgba(16,21,28,0.12)] sm:p-12">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-verdant">
                Certificate of completion
              </span>
              <span className="text-[13px] text-subtle">
                AwareCampus · {cert.college}
              </span>
            </div>
            <p className="text-[15px] text-body">This certifies that</p>
            <h2 className="font-display text-[36px] leading-tight text-ink sm:text-[42px]">
              {cert.studentName}
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-body">
              has successfully completed{" "}
              <span className="font-medium text-ink">{cert.course.title}</span>.
            </p>
            <dl className="mt-4 grid w-full gap-2 text-[13px] text-body sm:grid-cols-2">
              <div>
                <dt className="text-subtle">Code</dt>
                <dd className="font-mono font-medium text-ink">{cert.code}</dd>
              </div>
              <div>
                <dt className="text-subtle">Modules</dt>
                <dd className="font-medium text-ink">{cert.modulesLabel}</dd>
              </div>
              <div>
                <dt className="text-subtle">Completed</dt>
                <dd className="font-medium text-ink">{cert.completedOn}</dd>
              </div>
              <div>
                <dt className="text-subtle">Score</dt>
                <dd className="font-medium text-ink">{cert.scorePercent}%</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
    </div>
  );
}

function CertificateActions({ code }: { code: string }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button
        className="h-11 rounded-xl"
        render={<Link href={`/verify/${code}`} />}
        nativeButton={false}
      >
        <Copy data-icon="inline-start" />
        Open verify link
      </Button>
    </div>
  );
}
