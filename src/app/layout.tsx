// ─────────────────────────────────────────────────────────────
// src/app/layout.tsx
// Root layout — Server Component.
// Provides metadata, fonts and the shell that wraps all pages.
// ─────────────────────────────────────────────────────────────

import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/data";
import { RootShell } from "@/components/layout/RootShell";

// ── SSR Metadata (Open Graph, Twitter, SEO) ───────────────────
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Full Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Laravel",
    "NestJS",
    "Supabase",
    "PostgreSQL",
    "Docker",
    "Argentina",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

// ── Layout ────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <RootShell>{children}</RootShell>
      </body>
    </html>
  );
}
