import type { Metadata } from "next";
import { SITE_URL, PRESS_URL } from "@/content/config";
import { about, home } from "@/content/pages";
import { type Book, getSeries, bookPath, seriesPath, amazonHref } from "@/content/catalogue";
import { show, publishedEpisodes, episodePath } from "@/content/podcast";
import { entriesNewestFirst, entryPath, type DaybookEntry } from "@/content/daybook";

/**
 * §9 — OG images by page type. Until final art is supplied, register
 * placeholders in public/og/ stand in (same aspect as the final files).
 */
export type OgKind = "home" | "cover" | "show" | "seal";
type OgImage = { url: string; width: number; height: number; alt: string };

export function ogImages(kind: OgKind, book?: Book): OgImage[] {
  switch (kind) {
    case "cover":
      if (book?.cover.src) return [{ url: book.cover.src, width: book.cover.width, height: book.cover.height, alt: book.cover.alt }];
      return [{ url: "/og/cover-placeholder.png", width: 800, height: 1280, alt: book?.cover.alt ?? "Cover of The Night Charter by Emrys Callow." }];
    case "show":
      return [{ url: show.art.src ?? "/og/show-placeholder.png", width: show.art.src ? 3000 : 1200, height: show.art.src ? 3000 : 1200, alt: show.art.alt }];
    case "home":
      if (home.hero.art.src) return [{ url: home.hero.art.src, width: 1741, height: 979, alt: home.hero.art.alt }];
      return [{ url: "/og/home-placeholder.png", width: 1200, height: 630, alt: "Emrys Callow — historical fiction and horror from Black Barrow Press." }];
    default:
      return [{ url: "/art/seal-stone.jpg", width: 1024, height: 1024, alt: "The seal: a black raven on a pale stone doorway, the door ajar, inside a stone ring." }];
  }
}

export function canonicalUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/** Page metadata in the house pattern: "<Page> | Emrys Callow" (template in app/layout.tsx). */
export function pageMeta({
  title,
  description,
  path,
  og = "seal",
  book,
  absoluteTitle,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  og?: OgKind;
  book?: Book;
  absoluteTitle?: boolean;
  type?: "website" | "article" | "book";
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | Emrys Callow`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: canonicalUrl(path) },
    openGraph: { title: fullTitle, description, url: path, type, images: ogImages(og, book) },
    twitter: { card: og === "cover" || og === "show" ? "summary" : "summary_large_image", title: fullTitle, description },
  };
}

const AUTHOR_ID = `${SITE_URL}/about/#author`;
const PUBLISHER = { "@type": "Organization", name: "Black Barrow Press", url: PRESS_URL };

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: "Emrys Callow",
    url: SITE_URL,
    jobTitle: "Author",
    description: about.bio,
    worksFor: PUBLISHER,
  };
}

export function bookJsonLd(b: Book) {
  const url = canonicalUrl(bookPath(b));
  const s = getSeries(b.series);
  const buy = amazonHref(b);
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${url}#book`,
    name: b.title,
    url,
    bookFormat: "https://schema.org/EBook",
    inLanguage: "en",
    genre: ["Historical fiction", "Horror"],
    image: b.cover.src ? `${SITE_URL}${b.cover.src}` : `${SITE_URL}/og/cover-placeholder.png`,
    author: { "@type": "Person", "@id": AUTHOR_ID, name: "Emrys Callow", url: `${SITE_URL}/about/` },
    publisher: PUBLISHER,
    ...(s ? { isPartOf: { "@type": "BookSeries", name: s.name, url: canonicalUrl(seriesPath(s)) }, position: b.position } : {}),
    ...(b.biblio.publicationDate ? { datePublished: b.biblio.publicationDate } : {}),
    ...(buy
      ? { offers: { "@type": "Offer", url: buy, price: b.biblio.price.replace(/[^0-9.]/g, ""), priceCurrency: "USD", availability: "https://schema.org/InStock" } }
      : {}),
  };
}

export function seriesJsonLd(sSlug: string) {
  const s = getSeries(sSlug);
  if (!s) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BookSeries",
    name: s.name,
    url: canonicalUrl(seriesPath(s)),
    author: { "@type": "Person", "@id": AUTHOR_ID, name: "Emrys Callow" },
    publisher: PUBLISHER,
  };
}

export function podcastJsonLd() {
  const eps = publishedEpisodes();
  return {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: show.name,
    url: canonicalUrl("/podcast/"),
    description: show.line,
    inLanguage: "en",
    author: { "@type": "Person", "@id": AUTHOR_ID, name: "Emrys Callow" },
    publisher: PUBLISHER,
    ...(eps.length
      ? { episode: eps.map((e) => ({ "@type": "PodcastEpisode", name: e.title, url: canonicalUrl(episodePath(e)), episodeNumber: e.number, ...(e.date ? { datePublished: e.date } : {}) })) }
      : {}),
  };
}

export function blogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "The Daybook",
    url: canonicalUrl("/blog/"),
    author: { "@type": "Person", "@id": AUTHOR_ID, name: "Emrys Callow" },
    publisher: PUBLISHER,
    blogPost: entriesNewestFirst().map((e) => ({
      "@type": "BlogPosting",
      headline: e.title,
      url: canonicalUrl(entryPath(e)),
      ...(e.date ? { datePublished: e.date } : {}),
    })),
  };
}

export function postingJsonLd(e: DaybookEntry) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: e.title,
    description: e.standfirst,
    url: canonicalUrl(entryPath(e)),
    ...(e.date ? { datePublished: e.date } : {}),
    ...(e.updated ? { dateModified: e.updated } : {}),
    author: { "@type": "Person", "@id": AUTHOR_ID, name: "Emrys Callow" },
    publisher: PUBLISHER,
    isPartOf: { "@type": "Blog", name: "The Daybook", url: canonicalUrl("/blog/") },
  };
}

export function episodeJsonLd(e: import("@/content/podcast").Episode) {
  return {
    "@context": "https://schema.org",
    "@type": "PodcastEpisode",
    name: e.title,
    description: e.description,
    url: canonicalUrl(episodePath(e)),
    episodeNumber: e.number,
    ...(e.date ? { datePublished: e.date } : {}),
    ...(e.audioUrl ? { associatedMedia: { "@type": "MediaObject", contentUrl: e.audioUrl } } : {}),
    partOfSeries: { "@type": "PodcastSeries", name: show.name, url: canonicalUrl("/podcast/") },
    author: { "@type": "Person", "@id": AUTHOR_ID, name: "Emrys Callow" },
  };
}
