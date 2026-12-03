import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { cinzel, garamond, alegreya } from "@/lib/fonts";
import { SITE_URL, SITE_LIVE } from "@/content/config";
import { seo } from "@/content/pages";
import { ogImages } from "@/lib/seo";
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
  icons: { icon: "/icon.svg" },
  robots: SITE_LIVE ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#14110e", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${garamond.variable} ${alegreya.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        {/* Cookie-free analytics (Vercel Web Analytics, scoped to this project only). */}
        <Analytics />
      </body>
    </html>
  );
}
