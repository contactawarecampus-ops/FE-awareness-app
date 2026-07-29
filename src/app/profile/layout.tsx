import { StudentShell } from "@/components/layout/student-shell";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StudentShell>{children}</StudentShell>;
}
