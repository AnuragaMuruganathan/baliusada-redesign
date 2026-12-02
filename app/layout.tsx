import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bali Usada | Meditasi Kesehatan dan Ketenangan",
  description:
    "Pelajari Meditasi Kesehatan Bali Usada untuk melatih pikiran harmonis melalui konsentrasi, kesadaran, kebijaksanaan, dan cinta kasih.",
  keywords: [
    "Bali Usada",
    "meditasi kesehatan",
    "meditasi Bali",
    "pikiran harmonis",
    "Pak Merta Ada",
  ],
  openGraph: {
    title: "Bali Usada | Meditasi Kesehatan dan Ketenangan",
    description: "Berpikir harmonis untuk kesehatan dan ketenangan.",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/images/hero-1200.webp", alt: "Bali Usada Center" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#005E2C",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <head>
        <link
          rel="preload"
          href="/fonts/montserrat-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
