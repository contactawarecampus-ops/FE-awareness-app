import Link from "next/link";
import { notFound } from "next/navigation";
import { QuizInteractive } from "@/components/learn/quiz-interactive";
import type { QuizResponse } from "@/lib/api/types";
import { SLUG_PATTERN } from "@/lib/security/constants";
import { redirectToLogin } from "@/lib/server/auth-redirect";
import { backendFetch } from "@/lib/server/backend";
import { getSessionToken } from "@/lib/server/session";
import { Button } from "@/components/ui/button";

export default async function QuizPage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;

  if (!SLUG_PATTERN.test(moduleId)) {
    notFound();
  }

  const token = await getSessionToken();
  if (!token) redirectToLogin(`/learn/quiz/${moduleId}`);

  const result = await backendFetch<QuizResponse>(
    `/student/modules/${encodeURIComponent(moduleId)}/quiz`,
    { token: token! },
  );

  if (!result.ok) {
    if (result.status === 404) notFound();
    if (result.status === 401) redirectToLogin(`/learn/quiz/${moduleId}`);
    return (
      <div className="mx-auto flex max-w-xl flex-col gap-4 rounded-2xl border border-apricot/40 bg-apricot-soft p-6 text-apricot-fg">
        <h1 className="font-display text-[24px] text-ink">Quiz unavailable</h1>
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

  return <QuizInteractive quiz={result.data} moduleId={moduleId} />;
}
