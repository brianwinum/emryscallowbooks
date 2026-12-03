import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { LettersPanel } from "@/components/LettersPanel";
import { lettersPage, letters } from "@/content/pages";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Letters", description: letters.cadence, path: "/letters/", og: "seal" });

type Status = "idle" | "success" | "invalid" | "error";

/** Past letters: an archive list, filled as letters go out. */
const pastLetters: { date: string; title: string; href: string }[] = [];

export default async function LettersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  // JS-off path: /api/letters redirects here with the result.
  const initial: Status = status === "joined" ? "success" : status === "invalid" ? "invalid" : status === "error" ? "error" : "idle";
  return (
    <Shell current="letters" updated={lettersPage.updated}>
      <header className="page-head">
        <p className="eyebrow">{lettersPage.eyebrow}</p>
        <h1>{lettersPage.headline}</h1>
      </header>
      <section className="carry" aria-labelledby="carry-heading">
        <h2 id="carry-heading" className="small-head">{lettersPage.carryHeading}</h2>
        <ul className="carry-list">
          {lettersPage.carry.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
      <LettersPanel id="letters-page" initialStatus={initial} />
      <section className="past" aria-labelledby="past-heading">
        <h2 id="past-heading" className="small-head">{lettersPage.pastHeading}</h2>
        {pastLetters.length ? (
          <ol className="entries">
            {pastLetters.map((l) => (
              <li key={l.href} className="entry">
                <p className="stamp">{l.date}</p>
                <a className="entry-title" href={l.href}>{l.title}</a>
              </li>
            ))}
          </ol>
        ) : (
          <p className="empty-line">{lettersPage.pastEmpty}</p>
        )}
      </section>
    </Shell>
  );
}
