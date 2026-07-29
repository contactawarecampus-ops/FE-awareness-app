import { StudentShell } from "@/components/layout/student-shell";

export default function AskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StudentShell>{children}</StudentShell>;
}
