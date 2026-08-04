import Link from "next/link";
import { notFound } from "next/navigation";
import { LiveCertificateView } from "@/components/certificate/live-certificate-view";
import { Button } from "@/components/ui/button";
import { SLUG_PATTERN } from "@/lib/security/constants";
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

type PageProps = {
  params: Promise<{ courseSlug: string }>;
};

export default async function CertificateDetailPage({ params }: PageProps) {
  const { courseSlug } = await params;
  if (!SLUG_PATTERN.test(courseSlug)) {
    notFound();
  }

  const token = await getSessionToken();
  if (!token) redirectToLogin(`/certificate/${courseSlug}`);

  const result = await backendFetch<CertificateResponse>(
    `/student/certificates/${encodeURIComponent(courseSlug)}`,
    { token: token! },
  );

  if (!result.ok) {
    if (result.status === 401) {
      redirectToLogin(`/certificate/${courseSlug}`);
    }
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-display text-[32px] text-ink">
          Certificate not ready yet
        </h1>
        <p className="mt-3 text-[15px] text-body">
          Pass the final assessment (70%+) for this course to earn your
          verifiable certificate.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            className="h-12 rounded-xl"
            render={<Link href="/dashboard" />}
            nativeButton={false}
          >
            Back to course
          </Button>
          <Button
            variant="outline"
            className="h-12 rounded-xl"
            render={<Link href="/certificate" />}
            nativeButton={false}
          >
            All certificates
          </Button>
        </div>
      </div>
    );
  }

  const cert = result.data;

  return (
    <LiveCertificateView
      cert={{
        code: cert.code,
        studentName: cert.studentName,
        college: cert.college,
        courseTitle: cert.course.title,
        scorePercent: cert.scorePercent,
        completedOn: cert.completedOn,
      }}
      backHref="/certificate"
    />
  );
}
