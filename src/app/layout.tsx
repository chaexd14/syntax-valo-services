import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import "./globals.css";

const bodyFont = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

const displayFont = localFont({
  src: "./fonts/oxanium-latin.woff2",
  variable: "--font-display",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Synntax Valorant services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
