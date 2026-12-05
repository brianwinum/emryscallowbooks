import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, Band } from "@/components/Shell";
import { SeriesMark } from "@/components/Marks";
import { ArtSlot } from "@/components/ArtSlot";
import { Cover } from "@/components/Cover";
import { BookEntries } from "@/components/BookEntries";
import { LettersBlock } from "@/components/LettersBlock";
import { NoBreakWords } from "@/components/NoBreakWords";
import { Rich } from "@/components/Rich";
import { JsonLd } from "@/components/JsonLd";
import { seriesPage } from "@/content/pages";
import { announcedSeries, getSeries, booksInSeries, bookPath, seriesPath } from "@/content/catalogue";
import { pageMeta, seriesJsonLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => announcedSeries().map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSeries((await params).slug);
  if (!s) return {};
  const meta = pageMeta({ title: `${s.name} — Series`, description: s.promise, path: seriesPath(s) });
  // OG: the series painting slot (v3 §8), else the seal default.
  if (s.art.src) meta.openGraph = { ...meta.openGraph, images: [{ url: s.art.src, width: 2560, height: 1600, alt: s.art.alt }] };
  return meta;
}

export default async function SeriesPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSeries((await params).slug);
  if (!s || !s.announced) notFound();
  const published = booksInSeries(s).filter((b) => b.published);
  const latest = published[published.length - 1];
  const ld = seriesJsonLd(s.slug);
  return (
    <Shell current="books" updated={seriesPage.updated}>
      <Band pad="head" labelledBy="series-h">
        <div className="series-head">
          <div>
            <SeriesMark art={s.mark} size={72} />
            <p className="eyebrow" style={{ marginTop: 24 }}>
              {seriesPage.eyebrow}
            </p>
            <h1 id="series-h" className="series-h1">
              <NoBreakWords text={s.displayName} />
            </h1>
            <p className="lead">{s.promise}</p>
            <p className="italic-line">{s.readingOrderLine}</p>
          </div>
          <ArtSlot art={s.art} sizes="(max-width: 760px) 100vw, 480px" className="series-art" priority label="SERIES ART · Constantinople painting · 16:10" />
        </div>
      </Band>

      <Band b="b" labelledBy="order-h">
        <p id="order-h" className="eyebrow" style={{ marginBottom: 36 }}>
          {seriesPage.orderEyebrow}
        </p>
        {latest && (
          <div className="feature-grid">
            <Link href={bookPath(latest)} tabIndex={-1} aria-hidden="true">
              <Cover book={latest} sizes="(max-width: 760px) 200px, 300px" />
            </Link>
            <div>
              <span className="stamp">
                BOOK {latest.position} · THE LATEST
              </span>
              <h2 className="h-title">{latest.displayTitle}</h2>
              {latest.featuredBlurb.map((p) => (
                <p key={p.slice(0, 24)} className="body">
                  <Rich text={p} />
                </p>
              ))}
              <Link className="btn btn-primary" href={bookPath(latest)}>
                {seriesPage.aboutBook}
              </Link>
            </div>
          </div>
        )}
        <BookEntries s={s} skip={latest ? [latest.slug] : []} keepingLines />
      </Band>

      <Band labelledBy="world-h">
        <p id="world-h" className="eyebrow" style={{ marginBottom: 32 }}>
          {seriesPage.worldEyebrow}
        </p>
        <ul className="cards world-cards" role="list">
          {s.world.map((w) => (
            <li key={w.title} className="card">
              <h3 className="h-card" style={{ textTransform: "uppercase" }}>
                {w.title}
              </h3>
              <p className="body">{w.text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <LettersBlock band="b" />
      {ld && <JsonLd data={ld} />}
    </Shell>
  );
}
