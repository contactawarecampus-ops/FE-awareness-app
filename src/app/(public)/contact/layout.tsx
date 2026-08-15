import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a free pilot",
  description:
    "Register your college for a free AwareCampus pilot — private student programmes with NAAC/IQAC-ready outcome reports. No procurement maze.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
