import type { Metadata } from "next";
import { CollegeQueryProvider } from "@/components/college/college-query-provider";
import { CollegeShell } from "@/components/layout/college-shell";

export const metadata: Metadata = {
  title: "College console",
};

export default function CollegeConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CollegeQueryProvider>
      <CollegeShell>{children}</CollegeShell>
    </CollegeQueryProvider>
  );
}
