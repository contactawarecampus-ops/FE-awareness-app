import { AssessmentInteractive } from "@/components/learn/assessment-interactive";
import { LockedContentNotice } from "@/components/learn/locked-content-notice";
import type { AssessmentResponse } from "@/lib/api/types";
import { classifyHttpAccess } from "@/lib/security/access-policy";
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
    const kind = classifyHttpAccess(result.status);
    if (kind === "unauthorized") redirectToLogin("/learn/assessment");
    if (kind === "forbidden") {
      return (
        <LockedContentNotice
          title="Assessment not unlocked yet"
          message={
            result.message ||
            "Complete all modules before taking the final assessment. Your progress is saved."
          }
          backLabel="Back to learning"
        />
      );
    }
    return (
      <LockedContentNotice
        title="Assessment unavailable"
        message={result.message}
        backLabel="Back to learning"
      />
    );
  }

  return <AssessmentInteractive assessment={result.data} />;
}
