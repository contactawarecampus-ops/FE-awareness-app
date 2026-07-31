import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "College",
};

export default function CollegeRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
