import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { EntryLine } from "@/components/EntryLine";
import { LettersPanel } from "@/components/LettersPanel";
import { daybookIndex } from "@/content/pages";
import { entriesNewestFirst, stamps, type DaybookStamp } from "@/content/daybook";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => (Object.keys(stamps) as DaybookStamp[]).map((stamp) => ({ stamp }));

const titleCase = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

export async function generateMetadata({ params }: { params: Promise<{ stamp: string }> }): Promise<Metadata> {
  const k = (await params).stamp as DaybookStamp;
  if (!stamps[k]) return {};
  return pageMeta({ title: `${titleCase(stamps[k].label)} — The Daybook`, description: daybookIndex.line, path: `/blog/category/${k}/`, og: "seal" });
}

export default async function DaybookCategory({ params }: { params: Promise<{ stamp: string }> }) {
  const k = (await params).stamp as DaybookStamp;
  if (!stamps[k]) notFound();
  const list = entriesNewestFirst().filter((e) => e.stamp === k);
  return (
    <Shell current="blog" updated={daybookIndex.updated}>
      <header className="page-head">
        <p className="eyebrow">
          <Link href="/blog/">{daybookIndex.eyebrow}</Link>
        </p>
        <h1>{stamps[k].label}</h1>
        <nav className="stamp-nav" aria-label="Daybook categories">
          {(Object.keys(stamps) as DaybookStamp[]).map((s) => (
            <Link key={s} className="stamp" href={`/blog/category/${s}/`} aria-current={s === k ? "page" : undefined}>
              {stamps[s].label}
            </Link>
          ))}
        </nav>
      </header>
      <ol className="entries">
        {list.map((e) => (
          <EntryLine key={e.slug} e={e} />
        ))}
      </ol>
      <LettersPanel id="letters" />
    </Shell>
  );
}
