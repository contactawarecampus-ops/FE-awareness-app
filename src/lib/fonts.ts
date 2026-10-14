import localFont from "next/font/local";

/**
 * Self-hosted fonts — avoids next/font/google build flakes on Next.js 16
 * (Turbopack chokes on extensionless Google Font URLs; see vercel/next.js#99114).
 */

export const inter = localFont({
  src: "../fonts/Inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: "Arial",
});

export const montserrat = localFont({
  src: "../fonts/Montserrat-latin.woff2",
  weight: "600 800",
  style: "normal",
  display: "swap",
  variable: "--font-montserrat",
  adjustFontFallback: "Arial",
});

export const geistMono = localFont({
  src: "../fonts/GeistMono-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-geist-mono",
  adjustFontFallback: "Arial",
});

export const notoKannada = localFont({
  src: "../fonts/NotoSansKannada-kannada.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-noto-kannada",
  adjustFontFallback: false,
});

export const certificateSerif = localFont({
  src: [
    {
      path: "../fonts/LibreBaskerville-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/LibreBaskerville-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/LibreBaskerville-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-certificate-serif",
  adjustFontFallback: "Times New Roman",
});
