import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { gloock, spectral, barlow } from "@/lib/fonts";
import { SITE_URL, SITE_LIVE } from "@/content/config";
import { seo } from "@/content/pages";
import { ogImages } from "@/lib/seo";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: seo.homeTitle, template: "%s | Emrys Callow" },
  description: seo.homeDescription,
  applicationName: "Emrys Callow",
  authors: [{ name: "Emrys Callow" }],
  publisher: "Black Barrow Press",
  openGraph: { type: "website", siteName: "Emrys Callow", locale: "en_US", images: ogImages("home") },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon-64.png", type: "image/png", sizes: "64x64" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
  robots: SITE_LIVE ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0B0B0D", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gloock.variable} ${spectral.variable} ${barlow.variable}`}>
      <head>
        {/* Without JavaScript the full nav shows; the MENU toggle needs JS. */}
        <noscript>
          <style>{`.menu-btn{display:none!important}.nav-desktop{display:flex!important;flex-wrap:wrap}.to-top{opacity:1!important;visibility:visible!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <div id="top" tabIndex={-1} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <BackToTop />
        {/* Cookie-free analytics (Vercel Web Analytics, scoped to this project only). */}
        <Analytics />
      </body>
    </html>
  );
}
