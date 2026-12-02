import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ArtSlot } from "@/components/ArtSlot";
import { Cover } from "@/components/Cover";
import { Ring } from "@/components/Marks";
import { SectionLabel } from "@/components/SectionLabel";
import { BuyLink } from "@/components/BuyLink";
import { Rich } from "@/components/Rich";
import { JsonLd } from "@/components/JsonLd";
import { book, metaDescription } from "@/content/book";
import { blurb } from "@/content/blurb";
import { excerpt } from "@/content/excerpt";
import { ogImages, canonical, bookJsonLd } from "@/lib/seo";

const TITLE = "The Night Charter — Book 1 of The Rune-Bound";

export const metadata: Metadata = {
  title: TITLE,
  description: metaDescription,
  alternates: canonical(`/${book.slug}`),
  openGraph: { images: ogImages(), description: metaDescription, url: `/${book.slug}`, type: "book", title: `${TITLE} · Emrys Callow` },
};

export default function BookPage() {
  return (
    <>
      <section className="book-hero" aria-labelledby="book-title">
        <ArtSlot art={book.pageArt} sizes="100vw" priority />
        <div className="book-scrim" aria-hidden="true" />
        <SiteHeader current="/the-night-charter" />
        <div className="book-grid">
          <Cover sizes="(max-width: 640px) 220px, (max-width: 1100px) 320px, 400px" priority />
          <div className="book-info">
            <p className="eyebrow">{book.eyebrow}</p>
            <h1 id="book-title">{book.displayTitle}</h1>
            <p className="book-tagline">{book.tagline}</p>
            <div className="book-blurb">
              {blurb.map((p) => (
                <p key={p.slice(0, 24)}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
            <div className="book-buy">
              <BuyLink className="btn btn-wax">{book.buyCta}</BuyLink>
            </div>
          </div>
        </div>
      </section>

      <main id="main">
        <article className="vellum excerpt" aria-labelledby="excerpt-heading">
          <header>
            <p className="eyebrow">{book.excerptEyebrow}</p>
            <h2 id="excerpt-heading">{book.excerptHeading}</h2>
          </header>
          <div className="excerpt-body">
            {excerpt.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </div>
          <p className="excerpt-more">
            <BuyLink className="text-link">{book.excerptCta}</BuyLink>
          </p>
        </article>

        <section className="world" aria-labelledby="world-label">
          <SectionLabel id="world-label">{book.worldLabel}</SectionLabel>
          <ul className="ledger">
            {book.world.map((w) => (
              <li key={w.heading}>
                <div className="ledger-art" data-slot={w.art.slot}>
                  <ArtSlot art={w.art} sizes="(max-width: 860px) 100vw, 230px" />
                </div>
                <h3>{w.heading}</h3>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="closing" aria-label="About this book">
          <p className="content-note">{book.contentNote}</p>
          <Ring size={42} />
          <p className="series-line">
            <Rich text={book.seriesLine} />
          </p>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={bookJsonLd()} />
    </>
  );
}
