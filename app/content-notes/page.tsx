import type { Metadata } from "next";
import Link from "next/link";
import { Shell, Band } from "@/components/Shell";
import { DraftMark } from "@/components/DraftMark";
import { contentNotesPage } from "@/content/pages";
import { config, AUTHOR_MAILBOX } from "@/content/config";
import { allBooksInOrder, bookPath, positionStamp } from "@/content/catalogue";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: contentNotesPage.title, description: contentNotesPage.standfirst, path: "/content-notes/", og: "seal" });

/** §16 — every book, notes from the final manuscript, in groups. */
export default function ContentNotes() {
  return (
    <Shell current="books" updated={contentNotesPage.updated}>
      <Band pad="head">
        <p className="eyebrow">{contentNotesPage.eyebrow}</p>
        <h1 className="h1">{contentNotesPage.headline}</h1>
        <p className="lead" style={{ marginTop: 20 }}>
          {contentNotesPage.standfirst}
        </p>
      </Band>
      <Band b="b" label="Notes by book">
        {allBooksInOrder().map((b) => (
          <section key={b.slug} id={b.contentNotesAnchor} className="notes-grid" aria-labelledby={`notes-${b.slug}`}>
            <div>
              <p className="eyebrow">{positionStamp(b)}</p>
              <h2 id={`notes-${b.slug}`} className="h-title" style={{ fontSize: 30 }}>
                {b.displayTitle}
              </h2>
              {!config.contentNotesApproved && <DraftMark>Draft · approval needed (§20)</DraftMark>}
              {b.published && (
                <p style={{ marginTop: 18 }}>
                  <Link className="tlink" href={bookPath(b)}>
                    {contentNotesPage.aboutBook}
                  </Link>
                </p>
              )}
            </div>
            {b.contentNotes ? (
              <dl className="note-rows">
                {b.contentNotes.map((g) => (
                  <div key={g.label}>
                    <dt>{g.label}</dt>
                    <dd>{g.text}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="italic-line">{contentNotesPage.futureLine}</p>
            )}
          </section>
        ))}
      </Band>
      <Band labelledBy="future-h">
        <div className="measure-680" style={{ marginLeft: 0 }}>
          <h2 id="future-h" className="eyebrow">
            {contentNotesPage.futureEyebrow}
          </h2>
          <p className="italic-line">{contentNotesPage.futureLine}</p>
          <hr className="rule" />
          <p className="body">
            {contentNotesPage.questionsBefore}
            <a className="ulink" href={`mailto:${AUTHOR_MAILBOX}`}>
              {AUTHOR_MAILBOX}
            </a>
          </p>
        </div>
      </Band>
    </Shell>
  );
}
