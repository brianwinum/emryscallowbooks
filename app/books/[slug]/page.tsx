import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, Band } from "@/components/Shell";
import { Cover } from "@/components/Cover";
import { BuyLink } from "@/components/BuyLink";
import { LettersBlock } from "@/components/LettersBlock";
import { DraftMark } from "@/components/DraftMark";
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
  const L = bookPage.biblio;
  return (
    <Shell current="books" updated={bookPage.updated}>
      <Band pad="head" labelledBy="book-h">
        <div className="book-top">
          <Cover book={b} sizes="(max-width: 760px) 240px, 380px" priority />
          <div>
            <p className="eyebrow">{positionStamp(b)}</p>
            <h1 id="book-h" className="h1">
              {b.title}
            </h1>
            <p className="book-hook">{b.hook}</p>
            <div className="book-desc">
              {b.description.map((p) => (
                <p key={p.slice(0, 32)}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
            <div className="book-buy">
              <BuyLink book={b}>{bookPage.buyCta}</BuyLink>
              {!bib.asin && <DraftMark>ASIN assigned at publication (launch blocker 2) · buy button appears then</DraftMark>}
            </div>
            <dl className="biblio">
              <div>
                <dt>{L.format} — </dt>
                <dd>{bib.format}</dd>
              </div>
              <div>
                <dt>{L.publisher} — </dt>
                <dd>{bib.publisher}</dd>
              </div>
              <div>
                <dt>{L.language} — </dt>
                <dd>{bib.language}</dd>
              </div>
              <div>
                <dt>{L.price} — </dt>
                <dd>{bib.price}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Band>

      <Band b="b" labelledBy="excerpt-h">
        <div className="measure-720">
          <p className="eyebrow">{bookPage.excerptEyebrow}</p>
          <h2 id="excerpt-h" className="h2" style={{ marginBottom: 36 }}>
            {bookPage.excerptHeading}
          </h2>
          <div className="longform">
            {b.excerpt.map((p) => (
              <p key={p.slice(0, 40)}>
                <Rich text={p} />
              </p>
            ))}
          </div>
          <div className="excerpt-end">
            <BuyLink book={b} variant="link">
              {bookPage.excerptCta}
            </BuyLink>
          </div>
        </div>
      </Band>

      <Band pad="compact" label="Contents">
        <p className="eyebrow">{bookPage.contentsEyebrow}</p>
        <p className="contents-line">
          <Link className="ulink" href={`/content-notes/#${b.contentNotesAnchor}`}>
            {b.contentsLine}
          </Link>
        </p>
        <p className="italic-line" style={{ marginTop: 28, maxWidth: 760, color: "var(--bone-soft)" }}>
          <Rich text={b.footLine} />
        </p>
      </Band>

      <LettersBlock band="b" />
      <JsonLd data={bookJsonLd(b)} />
    </Shell>
  );
}
