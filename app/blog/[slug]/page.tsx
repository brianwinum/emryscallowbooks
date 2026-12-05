import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, Band } from "@/components/Shell";
import { LettersBlock } from "@/components/LettersBlock";
import { DraftMark, Slot } from "@/components/DraftMark";
import { Rich } from "@/components/Rich";
import { JsonLd } from "@/components/JsonLd";
import { daybookIndex, formatDate } from "@/content/pages";
import { daybook, getEntry, hasPage, entryPath, stamps, numberStamp } from "@/content/daybook";
import { pageMeta, postingJsonLd } from "@/lib/seo";

export const dynamicParams = false;
// Only entries with text and (pre-launch) or approval get a page.
export const generateStaticParams = () => daybook.filter(hasPage).map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = getEntry((await params).slug);
  if (!e) return {};
  return pageMeta({ title: `${e.title} — The Daybook`, description: e.standfirst, path: entryPath(e), og: "seal", type: "article" });
}

export default async function EntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const e = getEntry((await params).slug);
  if (!e || !e.body) notFound();
  return (
    <Shell current="blog" updated={e.updated ?? daybookIndex.updatedStamp}>
      <Band pad="head" labelledBy="entry-h">
        <div className="measure-720">
          <Link className="back" href="/blog/">
            {daybookIndex.back}
          </Link>
          <div className="meta-row">
            <span className="label">
              {daybookIndex.entryLabel} {numberStamp(e.number)}
            </span>
            <Link className="stamp" href={`/blog/category/${e.stamp}/`}>
              {stamps[e.stamp].label}
            </Link>
            <span className="label">{e.date ? <time dateTime={e.date}>{formatDate(e.date)}</time> : <Slot>[date]</Slot>}</span>
            <span className="label">{e.readingTime}</span>
          </div>
          <h1 id="entry-h" className="h1">
            {e.title}
          </h1>
          <p className="entry-standfirst">{e.standfirst}</p>
          {e.status === "draft" && <DraftMark>Draft · awaiting owner approval before it ships (§20)</DraftMark>}
        </div>
      </Band>
      <Band b="b" label="Entry">
        <div className="measure-720 longform dropcap">
          {e.body.map((p, i) =>
            p.startsWith("> ") ? (
              <blockquote key={i} className="pull">
                <Rich text={p.slice(2)} />
              </blockquote>
            ) : (
              <p key={i}>
                <Rich text={p} />
              </p>
            ),
          )}
        </div>
      </Band>
      <LettersBlock headline={daybookIndex.postClose} />
      <JsonLd data={postingJsonLd(e)} />
    </Shell>
  );
}
