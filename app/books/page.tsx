import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { Cover } from "@/components/Cover";
import { LettersPanel } from "@/components/LettersPanel";
import { booksIndex } from "@/content/pages";
import { allBooksInOrder, bookPath, positionStamp } from "@/content/catalogue";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: booksIndex.title, description: booksIndex.line, path: "/books/", og: "seal" });

export default function BooksIndex() {
  const list = allBooksInOrder();
  return (
    <Shell current="book" updated={booksIndex.updated}>
      <header className="page-head">
        <p className="eyebrow">{booksIndex.eyebrow}</p>
        <h1>{booksIndex.title}</h1>
        <p className="page-line">{booksIndex.line}</p>
      </header>
      <ol className="entries book-entries">
        {list.map((b) =>
          b.published ? (
            <li key={b.slug} className="entry book-entry">
              <Link href={bookPath(b)} className="entry-cover" tabIndex={-1} aria-hidden="true">
                <Cover book={b} sizes="160px" />
              </Link>
              <div>
                <p className="stamp">{positionStamp(b)}</p>
                <h2 className="entry-title">
                  <Link href={bookPath(b)}>{b.title}</Link>
                </h2>
                <p className="entry-standfirst">{b.hook}</p>
                <p className="stamp stamp-quiet">{b.biblio.formatLine}</p>
              </div>
            </li>
          ) : (
            <li key={b.slug} className="entry book-entry keeping">
              <div>
                <p className="stamp">{positionStamp(b)}</p>
                <p className="stamp stamp-keeping">{booksIndex.keepingStamp}</p>
                <a className="text-link" href="#letters">Letters from Black Barrow</a>
              </div>
            </li>
          ),
        )}
      </ol>
      <LettersPanel id="letters" />
    </Shell>
  );
}
