import Link from "next/link";
import { LiveCertificateView } from "@/components/certificate/live-certificate-view";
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
  passThresholdPercent?: number;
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
          render={<Link href="/dashboard" />}
          nativeButton={false}
        >
          Back to course
        </Button>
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
        passThresholdPercent: cert.passThresholdPercent ?? 70,
      }}
    />
  );
}
