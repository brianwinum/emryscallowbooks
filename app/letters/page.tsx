import type { Metadata } from "next";
import { Shell, Band } from "@/components/Shell";
import { LettersBlock } from "@/components/LettersBlock";
import type { JoinStatus } from "@/components/useJoin";
import { lettersPage, letters } from "@/content/pages";
import { config } from "@/content/config";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Letters from Black Barrow", description: letters.cadence, path: "/letters/", og: "seal" });

/** Past letters: an archive list, filled as letters go out. */
const pastLetters: { date: string; title: string; href: string }[] = [];

export default async function LettersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  // JS-off path: every letters form posts to /api/letters/, which redirects here with the result.
  const initial: JoinStatus = status === "joined" ? "success" : status === "invalid" ? "invalid" : status === "error" ? "error" : "idle";
  const carry = [...(config.magnet ? [lettersPage.carryTale] : []), ...lettersPage.carry];
  return (
    <Shell current="letters" updated={lettersPage.updated}>
      <Band pad="head">
        <p className="eyebrow">{lettersPage.eyebrow}</p>
        <h1 className="h1">{lettersPage.headline}</h1>
      </Band>
      <Band b="b" labelledBy="carry-h">
        <div className="two-col">
          <h2 id="carry-h" className="eyebrow">
            {lettersPage.carryEyebrow}
          </h2>
          <ul className="ruled-list">
            {carry.map((c) => (
              <li key={c} className="cap-first">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Band>
      <LettersBlock id="letters-page" initialStatus={initial} />
      <Band b="b" labelledBy="past-h">
        <h2 id="past-h" className="eyebrow">
          {lettersPage.pastEyebrow}
        </h2>
        {pastLetters.length ? (
          <ul className="ruled-list">
            {pastLetters.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.title}</a> · {l.date}
              </li>
            ))}
          </ul>
        ) : (
          <p className="italic-line" style={{ borderTop: "1px solid var(--hair-strong)", borderBottom: "1px solid var(--hair-strong)", padding: "28px 0", marginTop: 18 }}>
            {lettersPage.pastEmpty}
          </p>
        )}
      </Band>
    </Shell>
  );
}
