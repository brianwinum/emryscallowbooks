import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageStrip } from "@/components/PageStrip";
import { ArtSlot } from "@/components/ArtSlot";
import { Cover } from "@/components/Cover";
import { Knot } from "@/components/Marks";
import { BuyLink } from "@/components/BuyLink";
import { LettersPanel } from "@/components/LettersPanel";
import { Rich, plain } from "@/components/Rich";
import { JsonLd } from "@/components/JsonLd";
import { bookPage } from "@/content/pages";
import { books, getBook, getSeries, bookPath, positionStamp } from "@/content/catalogue";
import { pageMeta, bookJsonLd } from "@/lib/seo";

export const dynamicParams = false;
// Unannounced titles are never in the catalogue; announced-but-unpublished books get no page until published.
export const generateStaticParams = () => books.filter((b) => b.published).map((b) => ({ slug: b.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBook((await params).slug);
  if (!b) return {};
  const s = getSeries(b.series);
  return pageMeta({
    title: `${b.title} — ${s?.name ?? ""} Book ${b.position}`,
    description: plain(b.description[0]).slice(0, 300),
    path: bookPath(b),
    og: "cover",
    book: b,
    type: "book",
  });
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBook((await params).slug);
  if (!b || !b.published) notFound();
  const bib = b.biblio;
  return (
    <>
      <section className="book-hero" aria-labelledby="book-title">
        <ArtSlot art={b.pageArt} sizes="100vw" priority />
        <div className="book-scrim" aria-hidden="true" />
        <SiteHeader current="book" />
        <div className="book-grid">
          <Cover book={b} sizes="(max-width: 640px) 220px, (max-width: 1100px) 320px, 400px" priority />
          <div className="book-info">
            <p className="eyebrow">{positionStamp(b)}</p>
            <h1 id="book-title">{b.displayTitle}</h1>
            <p className="book-tagline">{b.hook}</p>
            <div className="book-blurb">
              {b.description.map((p) => (
                <p key={p.slice(0, 24)}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
            <div className="book-buy">
              <BuyLink book={b} className="btn btn-wax">
                {bookPage.buyCta}
              </BuyLink>
            </div>
            <dl className="biblio">
              <div><dt>FORMAT</dt><dd>{bib.format}</dd></div>
              <div><dt>PUBLISHER</dt><dd>{bib.publisher}</dd></div>
              <div><dt>LANGUAGE</dt><dd>{bib.language}</dd></div>
              <div><dt>PRICE</dt><dd>{bib.price}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <main id="main">
        <article className="vellum excerpt" aria-labelledby="excerpt-heading">
          <header>
            <p className="eyebrow">{bookPage.excerptEyebrow}</p>
            <h2 id="excerpt-heading">{bookPage.excerptHeading}</h2>
          </header>
          <div className="excerpt-body">
            {b.excerpt.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </div>
          <p className="excerpt-more">
            <BuyLink book={b} className="text-link">
              {bookPage.excerptCta}
            </BuyLink>
          </p>
        </article>

        <section className="closing" aria-label="About this book">
          <p className="content-note">
            <Link href={`/content-notes/#${b.contentNotesAnchor}`}>{b.contentsLine}</Link>
          </p>
          <Knot size={42} />
          <p className="series-line">
            <Rich text={b.footLine} />
          </p>
        </section>

        <LettersPanel id="letters" />
      </main>
      <PageStrip updated={bookPage.updated} />
      <SiteFooter />
      <JsonLd data={bookJsonLd(b)} />
    </>
  );
}
