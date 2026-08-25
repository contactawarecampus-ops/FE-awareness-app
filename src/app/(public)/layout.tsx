import type { Metadata } from "next";
import { HashScrollOnLoad } from "@/components/layout/hash-scroll";
import { PublicFooter, PublicHeader } from "@/components/layout/public-chrome";
import "./landing.css";

export const metadata: Metadata = {
  title: {
    default: "AwareCampus — Beyond the Classroom.",
    template: "%s · AwareCampus",
  },
  description:
    "A student wellbeing platform helping colleges educate, protect, and empower students beyond academics.",
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="landing-shell flex min-h-dvh flex-col bg-white">
      <HashScrollOnLoad />
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
