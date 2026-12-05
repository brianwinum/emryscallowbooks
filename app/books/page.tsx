import type { Metadata } from "next";
import Link from "next/link";
import { Shell, Band } from "@/components/Shell";
import { SeriesMark } from "@/components/Marks";
import { BookEntries } from "@/components/BookEntries";
import { LettersBlock } from "@/components/LettersBlock";
import { NoBreakWords } from "@/components/NoBreakWords";
import { booksIndex } from "@/content/pages";
import { announcedSeries, seriesPath } from "@/content/catalogue";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: booksIndex.title, description: announcedSeries()[0]?.promise ?? booksIndex.headline, path: "/books/" });

export default function BooksIndex() {
  const all = announcedSeries();
  return (
    <Shell current="books" updated={booksIndex.updated}>
      <Band pad="head">
        <p className="eyebrow">{booksIndex.eyebrow}</p>
        <h1 className="h1 measure-680">{booksIndex.headline}</h1>
        <p className="label" style={{ marginTop: 20, color: "var(--bone-soft)" }}>
          {booksIndex.formatLine}
        </p>
      </Band>
      {all.map((s, i) => (
        <Band key={s.slug} b={i % 2 === 0 ? "b" : "a"} labelledBy={`s-${s.slug}`}>
          <div className="series-group-head">
            <div>
              <SeriesMark art={s.mark} size={48} />
              <h2 id={`s-${s.slug}`} className="h-title">
                <NoBreakWords text={s.displayName} />
              </h2>
            </div>
            <Link className="tlink" href={seriesPath(s)}>
              {booksIndex.seriesLink}
            </Link>
          </div>
          <BookEntries s={s} />
        </Band>
      ))}
      <LettersBlock band={all.length % 2 === 0 ? "b" : "a"} />
    </Shell>
  );
}
