import { book } from "@/content/book";
import { SITE_URL } from "@/content/config";

/**
 * OG image = the cover slot (spec §5). Until final art is verified, the
 * register placeholder cover (public/og/cover-placeholder.png) stands in.
 */
export function ogImages() {
  if (book.cover.src) return [{ url: book.cover.src, width: book.cover.width, height: book.cover.height, alt: book.cover.alt }];
  return [{ url: "/og/cover-placeholder.png", width: 800, height: 1280, alt: book.cover.alt }];
}

export function canonical(path: string) {
  return { canonical: path === "/" ? SITE_URL : `${SITE_URL}${path}` };
}

/** schema.org Book + author (Person) + publisher (Organization). */
export function bookJsonLd() {
  const url = `${SITE_URL}/${book.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${url}#book`,
    name: book.title,
    url,
    bookFormat: "https://schema.org/EBook",
    inLanguage: "en",
    genre: ["Historical fiction", "Horror"],
    image: book.cover.src ? `${SITE_URL}${book.cover.src}` : `${SITE_URL}/og/cover-placeholder.png`,
    author: { "@type": "Person", "@id": `${SITE_URL}/about#author`, name: book.author, url: `${SITE_URL}/about` },
    publisher: { "@type": "Organization", name: book.publisher },
    isPartOf: { "@type": "BookSeries", name: book.series },
    position: book.seriesPosition,
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/about#author`,
    name: "Emrys Callow",
    url: SITE_URL,
    description:
      "Emrys Callow writes historical fiction about the centuries when the dead were a practical problem. The Rune-Bound novels are published by Black Barrow Press.",
  };
}
