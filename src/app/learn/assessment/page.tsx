import Link from "next/link";
import { AssessmentInteractive } from "@/components/learn/assessment-interactive";
import { Button } from "@/components/ui/button";
import type { AssessmentResponse } from "@/lib/api/types";
import { redirectToLogin } from "@/lib/server/auth-redirect";
import { backendFetch } from "@/lib/server/backend";
import { getSessionToken } from "@/lib/server/session";

export default async function AssessmentPage() {
  const token = await getSessionToken();
  if (!token) redirectToLogin("/learn/assessment");

  const result = await backendFetch<AssessmentResponse>("/student/assessment", {
    token: token!,
  });

  if (!result.ok) {
    if (result.status === 401) redirectToLogin("/learn/assessment");
    return (
      <div className="mx-auto flex max-w-xl flex-col gap-4 rounded-2xl border border-apricot/40 bg-apricot-soft p-6 text-apricot-fg">
        <h1 className="font-display text-[24px] text-ink">
          Assessment unavailable
        </h1>
        <p className="text-[15px]">{result.message}</p>
        <Button
          className="h-11 w-fit rounded-xl"
          render={<Link href="/learn" />}
          nativeButton={false}
        >
          Back to dashboard
        </Button>
      </div>
    );
  }

  return <AssessmentInteractive assessment={result.data} />;
}
