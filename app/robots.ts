import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/config";

/** Only Vercel production is indexable; previews and local builds are not. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV !== "production") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
