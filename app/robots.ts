import type { MetadataRoute } from "next";
import { SITE_URL, SITE_LIVE } from "@/content/config";

/** Indexable only once the site is live (see SITE_LIVE in content/config.ts). */
export default function robots(): MetadataRoute.Robots {
  if (!SITE_LIVE) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
