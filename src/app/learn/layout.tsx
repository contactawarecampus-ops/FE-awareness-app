import { StudentShell } from "@/components/layout/student-shell";

export default function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StudentShell>{children}</StudentShell>;
}
