import { QuizInteractive } from "@/components/learn/quiz-interactive";
import { QUIZ_QUESTION } from "@/lib/data";

export default async function QuizPage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;

  return <QuizInteractive quiz={QUIZ_QUESTION} moduleId={moduleId} />;
}
