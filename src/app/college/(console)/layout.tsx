import type { Metadata } from "next";
import { CollegeShell } from "@/components/layout/college-shell";

export const metadata: Metadata = {
  title: "College console",
};

export default function CollegeConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CollegeShell>{children}</CollegeShell>;
}
