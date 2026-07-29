import type { Metadata } from "next";
import { PlatformShell } from "@/components/layout/platform-shell";

export const metadata: Metadata = {
  title: "Platform console",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PlatformShell>{children}</PlatformShell>;
}
