import { StudentShell } from "@/components/layout/student-shell";

export default function HubLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StudentShell>{children}</StudentShell>;
}
