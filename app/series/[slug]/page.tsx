import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { Cover } from "@/components/Cover";
import { ArtSlot } from "@/components/ArtSlot";
import { Knot } from "@/components/Marks";
import { SectionLabel } from "@/components/SectionLabel";
import { LettersPanel } from "@/components/LettersPanel";
import { NoBreakWords } from "@/components/NoBreakWords";
import { DraftMark } from "@/components/DraftMark";
import { Rich } from "@/components/Rich";
import { JsonLd } from "@/components/JsonLd";
import { seriesPage, booksIndex } from "@/content/pages";
import { series, getSeries, booksInSeries, bookPath, positionStamp } from "@/content/catalogue";
import { pageMeta, seriesJsonLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => series.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSeries((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.promise, path: `/series/${s.slug}/`, og: "seal" });
}

export default async function SeriesPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSeries((await params).slug);
  if (!s) notFound();
  const list = booksInSeries(s);
  const ld = seriesJsonLd(s.slug);
  return (
    <Shell current="book" updated={seriesPage.updated}>
      <header className="page-head series-head">
        <Knot size={64} />
        <h1>
          <NoBreakWords text={s.displayName} />
        </h1>
        <p className="page-line">{s.promiseExpanded ?? s.promise}</p>
        {!s.promiseExpanded && <DraftMark>Expanded series promise pending · shelf copy stands in</DraftMark>}
      </header>

      <section className="series-books" aria-labelledby="order-label">
        <SectionLabel id="order-label">{seriesPage.booksLabel}</SectionLabel>
        <ol className="entries book-entries">
          {list.map((b) => (
            <li key={b.slug} className="entry book-entry">
              {b.published ? (
                <>
                  <Link href={bookPath(b)} className="entry-cover" tabIndex={-1} aria-hidden="true">
                    <Cover book={b} sizes="160px" />
                  </Link>
                  <div>
                    <p className="stamp">{positionStamp(b)}</p>
                    <h2 className="entry-title">
                      <Link href={bookPath(b)}>{b.title}</Link>
                    </h2>
                    {b.featuredBlurb.slice(0, 1).map((p) => (
                      <p key={p.slice(0, 20)} className="entry-standfirst">
                        <Rich text={p} />
                      </p>
                    ))}
                    <p className="stamp stamp-quiet">{b.biblio.formatLine}</p>
                  </div>
                </>
              ) : (
                <div>
                  <p className="stamp">{positionStamp(b)}</p>
                  <p className="stamp stamp-keeping">{booksIndex.keepingStamp}</p>
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="world" aria-labelledby="world-label">
        <SectionLabel id="world-label">{seriesPage.worldLabel}</SectionLabel>
        <ul className="ledger">
          {s.world.map((w) => (
            <li key={w.title}>
              <div className="ledger-art" data-slot={w.art.slot}>
                <ArtSlot art={w.art} sizes="(max-width: 860px) 100vw, 230px" />
              </div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <LettersPanel id="letters" />
      {ld && <JsonLd data={ld} />}
    </Shell>
  );
}
