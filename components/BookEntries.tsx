import Link from "next/link";
import { Cover } from "./Cover";
import { type Series, booksInSeries, bookPath } from "@/content/catalogue";
import { booksIndex } from "@/content/pages";

/** §7 entries for one series: books in reading order, then IN THE KEEPING positions (never a title). */
export function BookEntries({ s, skip = [], keepingLines = false }: { s: Series; skip?: string[]; keepingLines?: boolean }) {
  const bs = booksInSeries(s).filter((b) => !skip.includes(b.slug));
  return (
    <>
      {bs.map((b) => (
        <article key={b.slug} className="book-row" aria-labelledby={`b-${b.slug}`}>
          <Link href={bookPath(b)} tabIndex={-1} aria-hidden="true">
            <Cover book={b} sizes="140px" label={false} />
          </Link>
          <div>
            <span className="stamp">
              {s.displayName} · BOOK {b.position}
            </span>
            <h3 id={`b-${b.slug}`} className="h-list">
              <Link href={bookPath(b)}>{b.displayTitle}</Link>
            </h3>
            <p className="italic-line">{b.hook}</p>
            <Link className="tlink" href={bookPath(b)}>
              {booksIndex.aboutBook}
            </Link>
          </div>
        </article>
      ))}
      {s.keeping.map((k) => (
        <div key={k.position} className="book-row book-row-keeping">
          <div className="keeping-tile" aria-hidden="true" />
          <div className="keeping-body">
            <span className="stamp">{booksIndex.keepingStamp}</span>
            {keepingLines && k.line && <p className="italic-line">{k.line}</p>}
            <Link className="tlink" href="/letters/">
              {booksIndex.joinLetters}
            </Link>
          </div>
        </div>
      ))}
    </>
  );
}
