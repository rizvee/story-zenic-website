import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND_LOGO_URL, BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${BRAND_NAME} — Video Editing & Motion Design`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    `${BRAND_TAGLINE} Watch selected work, see what goes into each project, and send a brief.`,
  icons: {
    icon: [{ url: BRAND_LOGO_URL, type: "image/png" }],
    apple: [{ url: BRAND_LOGO_URL, type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — Video Editing & Motion Design`,
    description: BRAND_TAGLINE,
    images: [
      {
        url: BRAND_LOGO_URL,
        width: 560,
        height: 560,
        alt: BRAND_NAME,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${BRAND_NAME} — Video Editing & Motion Design`,
    description: BRAND_TAGLINE,
    images: [BRAND_LOGO_URL],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[var(--brand-yellow)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--brand-ink)]"
          >
            Skip to content
          </a>
          <SiteHeader />
          <div id="main-content" className="flex-1">
            {children}
          </div>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
