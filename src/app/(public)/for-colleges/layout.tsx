import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register your college",
  description:
    "Register your institution for a free AwareCampus pilot. We review and activate college admin access.",
};

export default function ForCollegesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
