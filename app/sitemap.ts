import type { MetadataRoute } from "next";
import { SITE_URL, config } from "@/content/config";
import { books, announcedSeries, bookPath, seriesPath } from "@/content/catalogue";
import { daybook, stamps, entryPath, isListed } from "@/content/daybook";
import { publishedEpisodes, episodePath } from "@/content/podcast";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/books/",
    ...announcedSeries().map(seriesPath),
    ...books.filter((b) => b.published).map(bookPath),
    "/blog/",
    ...Object.keys(stamps).map((s) => `/blog/category/${s}/`),
    ...daybook.filter(isListed).map(entryPath),
    "/podcast/",
    ...publishedEpisodes().map(episodePath),
    "/about/",
    "/letters/",
    ...(config.magnet ? ["/free-tale/"] : []),
    ...(config.authorMailboxLive ? ["/contact/"] : []),
    "/content-notes/",
    "/editorial-policy/",
    "/privacy/",
    "/terms/",
    "/accessibility/",
  ];
  return paths.map((p) => ({ url: p === "/" ? SITE_URL : `${SITE_URL}${p}` }));
}
