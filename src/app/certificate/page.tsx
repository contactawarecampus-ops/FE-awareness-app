import Link from "next/link";
import { Award, ChevronRight, Lock } from "lucide-react";
import { StudentShell } from "@/components/layout/student-shell";
import { Button } from "@/components/ui/button";
import { redirectToLogin } from "@/lib/server/auth-redirect";
import { backendFetch } from "@/lib/server/backend";
import { getSessionToken } from "@/lib/server/session";
import { cn } from "@/lib/utils";

type CertificateCourseRow = {
  slug: string;
  title: string;
  status: "available" | "coming_soon" | string;
  lessonCount: number;
  estimatedMinutes: number | null;
  certificate: {
    code: string;
    scorePercent: number;
    completedOn: string;
    issuedAt: string;
  } | null;
};

type CertificatesListResponse = {
  courses: CertificateCourseRow[];
};

export default async function CertificateHubPage() {
  const token = await getSessionToken();
  if (!token) redirectToLogin("/certificate");

  const result = await backendFetch<CertificatesListResponse>(
    "/student/certificates",
    { token: token! },
  );

  if (!result.ok) {
    if (result.status === 401) {
      redirectToLogin("/certificate");
    }
    return (
      <StudentShell>
        <div className="mx-auto max-w-lg px-4 py-16 text-center">
          <h1 className="font-display text-[28px] text-ink">Certificates</h1>
          <p className="mt-3 text-[15px] text-body">
            Could not load your certificates. Please try again.
          </p>
        </div>
      </StudentShell>
    );
  }

  const courses = result.data.courses;
  const earned = courses.filter((c) => c.certificate).length;

  return (
    <StudentShell>
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="flex flex-col gap-2">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-verdant">
            Your credentials
          </p>
          <h1 className="font-display text-[28px] leading-tight text-ink sm:text-[32px]">
            Certificates
          </h1>
          <p className="text-[14px] leading-relaxed text-body">
            View a certificate for each awareness course you complete.
            {earned > 0
              ? ` You have earned ${earned} so far.`
              : " Pass a final assessment to unlock your first one."}
          </p>
        </header>

        <ul className="flex flex-col gap-3">
          {courses.map((course) => {
            const comingSoon = course.status !== "available";
            const earnedCert = course.certificate;

            return (
              <li
                key={course.slug}
                className={cn(
                  "rounded-2xl border border-border bg-card p-4 sm:p-5",
                  comingSoon && "opacity-80",
                )}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-full",
                      earnedCert ? "bg-mint text-verdant" : "bg-muted text-subtle",
                    )}
                  >
                    {comingSoon ? (
                      <Lock className="size-5" />
                    ) : (
                      <Award className="size-5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[15px] font-semibold leading-snug text-ink">
                      {course.title}
                    </h2>
                    {earnedCert ? (
                      <p className="mt-1 text-[13px] text-body">
                        Completed {earnedCert.completedOn}
                        <span className="text-subtle">
                          {" "}
                          · {earnedCert.code}
                        </span>
                      </p>
                    ) : comingSoon ? (
                      <p className="mt-1 text-[13px] text-subtle">
                        Coming soon — certificate unlocks when this programme
                        launches.
                      </p>
                    ) : (
                      <p className="mt-1 text-[13px] text-subtle">
                        Not earned yet — complete the course and pass the final
                        assessment.
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {earnedCert ? (
                    <Button
                      className="h-10 rounded-xl"
                      render={
                        <Link href={`/certificate/${course.slug}`} />
                      }
                      nativeButton={false}
                    >
                      View certificate
                      <ChevronRight data-icon="inline-end" className="size-4" />
                    </Button>
                  ) : comingSoon ? (
                    <Button
                      variant="outline"
                      className="h-10 rounded-xl"
                      disabled
                    >
                      Coming soon
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      className="h-10 rounded-xl"
                      render={<Link href="/dashboard" />}
                      nativeButton={false}
                    >
                      Continue course
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </StudentShell>
  );
}
