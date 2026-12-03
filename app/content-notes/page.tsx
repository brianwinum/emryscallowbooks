import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { DraftMark } from "@/components/DraftMark";
import { LettersPanel } from "@/components/LettersPanel";
import { contentNotesPage } from "@/content/pages";
import { config } from "@/content/config";
import { allBooksInOrder, bookPath, positionStamp } from "@/content/catalogue";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Content Notes", description: contentNotesPage.standfirst, path: "/content-notes/", og: "seal" });

export default function ContentNotes() {
  return (
    <Shell current="book" updated={contentNotesPage.updated}>
      <header className="page-head">
        {!config.contentNotesApproved && <DraftMark>Approval · Book 1 notes drafted from the final manuscript</DraftMark>}
        <p className="eyebrow">CONTENT NOTES</p>
        <h1>{contentNotesPage.headline}</h1>
        <p className="page-line">{contentNotesPage.standfirst}</p>
      </header>
      {allBooksInOrder().map((b) => (
        <section key={b.slug} id={b.contentNotesAnchor} className="vellum prose-panel notes" aria-labelledby={`notes-${b.slug}`}>
          <p className="stamp">{positionStamp(b)}</p>
          <h2 id={`notes-${b.slug}`}>
            {b.published ? <Link href={bookPath(b)}>{b.title}</Link> : b.title}
          </h2>
          {b.contentNotes ? (
            <dl className="note-groups">
              {b.contentNotes.map((g) => (
                <div key={g.label}>
                  <dt>{g.label}</dt>
                  <dd>{g.text}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p>{contentNotesPage.futureLine}</p>
          )}
        </section>
      ))}
      <p className="future-line">{contentNotesPage.futureLine}</p>
      <LettersPanel id="letters" />
    </Shell>
  );
}
