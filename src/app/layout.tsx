import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { AuthProvider } from "@/components/auth/auth-provider";
import { Toaster } from "@/components/ui/sonner";
import {
  geistMono,
  inter,
  montserrat,
  notoKannada,
} from "@/lib/fonts";
import { getCollegeSessionToken } from "@/lib/server/college-session";
import { getSessionToken } from "@/lib/server/session";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default:
      "AwareCampus — Structured student awareness programmes for Indian campuses",
    template: "%s · AwareCampus",
  },
  description:
    "Private, measurable programmes with accreditation-ready outcome reports. First programme: HIV & Sexual Health. Free pilot for Karnataka colleges.",
  openGraph: {
    title:
      "AwareCampus — Structured student awareness programmes for Indian campuses",
    description:
      "Private, measurable programmes with accreditation-ready outcome reports. First programme: HIV & Sexual Health. Free pilot for Karnataka colleges.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [studentToken, collegeToken] = await Promise.all([
    getSessionToken(),
    getCollegeSessionToken(),
  ]);

  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} ${geistMono.variable} ${notoKannada.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-canvas text-ink">
        <AuthProvider
          hasStudentCookie={Boolean(studentToken)}
          hasCollegeCookie={Boolean(collegeToken)}
        >
          {children}
          <Toaster />
        </AuthProvider>
      </body>
      <GoogleAnalytics gaId="G-MXM9MGWJ23" />
    </html>
  );
}
