import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/the-night-charter", "/about", "/letters", "/privacy", "/terms"].map((p) => ({ url: `${SITE_URL}${p}` }));
}
