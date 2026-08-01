import { redirect } from "next/navigation";

/** Module quizzes removed — only Final Assessment remains. */
export default function QuizRedirectPage() {
  redirect("/learn");
}
