import { StudentShell } from "@/components/layout/student-shell";

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StudentShell>{children}</StudentShell>;
}
