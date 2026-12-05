import Link from "next/link";
import { Shell, Band } from "./Shell";
import { EntryRow } from "./EntryRow";
import { LettersBlock } from "./LettersBlock";
import { daybookIndex } from "@/content/pages";
import { entriesNewestFirst, stamps, type DaybookStamp } from "@/content/daybook";

/** §11.1 — one template for the archive and its category filters. */
export function DaybookArchive({ stamp }: { stamp?: DaybookStamp }) {
  const list = entriesNewestFirst().filter((e) => !stamp || e.stamp === stamp);
  const keys = Object.keys(stamps) as DaybookStamp[];
  return (
    <Shell current="blog" updated={daybookIndex.updatedStamp}>
      <Band pad="head">
        <p className="eyebrow">{stamp ? <Link href="/blog/">{daybookIndex.eyebrow}</Link> : daybookIndex.eyebrow}</p>
        <h1 className="h1">{stamp ? stamps[stamp].label : daybookIndex.headline}</h1>
        <p className="lead" style={{ marginTop: 20, maxWidth: 680 }}>
          {daybookIndex.standfirst}
        </p>
      </Band>
      <Band b="b" label="Entries">
        <nav className="filters" aria-label="Daybook categories">
          <Link href="/blog/" aria-current={!stamp ? "page" : undefined}>
            {daybookIndex.all}
          </Link>
          {keys.map((k) => (
            <Link key={k} href={`/blog/category/${k}/`} aria-current={k === stamp ? "page" : undefined}>
              {stamps[k].label}
            </Link>
          ))}
        </nav>
        {list.length > 0 ? (
          <ul className="row-list" role="list">
            {list.map((e) => (
              <EntryRow key={e.slug} e={e} />
            ))}
          </ul>
        ) : (
          <p className="italic-line" style={{ padding: "40px 0", borderTop: "1px solid var(--hair-strong)" }}>
            {daybookIndex.emptyStamp}
          </p>
        )}
      </Band>
      <LettersBlock headline={daybookIndex.footHeadline} line={daybookIndex.footLine} />
    </Shell>
  );
}
