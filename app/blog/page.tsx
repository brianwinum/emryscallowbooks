import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { EntryLine } from "@/components/EntryLine";
import { LettersPanel } from "@/components/LettersPanel";
import { JsonLd } from "@/components/JsonLd";
import { daybookIndex } from "@/content/pages";
import { entriesNewestFirst, stamps, type DaybookStamp } from "@/content/daybook";
import { pageMeta, blogJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "The Daybook", description: daybookIndex.line, path: "/blog/", og: "seal" });

export default function DaybookIndex() {
  return (
    <Shell current="blog" updated={daybookIndex.updated}>
      <header className="page-head">
        <p className="eyebrow">{daybookIndex.eyebrow}</p>
        <h1>{daybookIndex.headline}</h1>
        <p className="page-line">{daybookIndex.line}</p>
        <nav className="stamp-nav" aria-label="Daybook categories">
          {(Object.keys(stamps) as DaybookStamp[]).map((k) => (
            <Link key={k} className="stamp" href={`/blog/category/${k}/`}>
              {stamps[k].label}
            </Link>
          ))}
        </nav>
      </header>
      <ol className="entries" reversed>
        {entriesNewestFirst().map((e) => (
          <EntryLine key={e.slug} e={e} />
        ))}
      </ol>
      <LettersPanel id="letters" />
      <JsonLd data={blogJsonLd()} />
    </Shell>
  );
}
