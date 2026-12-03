import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { LettersPanel } from "@/components/LettersPanel";
import { DraftMark } from "@/components/DraftMark";
import { Rich } from "@/components/Rich";
import { JsonLd } from "@/components/JsonLd";
import { daybookIndex, formatDate } from "@/content/pages";
import { daybook, getEntry, stamps, numberStamp, entryPath } from "@/content/daybook";
import { pageMeta, postingJsonLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => daybook.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = getEntry((await params).slug);
  if (!e) return {};
  return pageMeta({ title: e.title, description: e.standfirst, path: entryPath(e), og: "seal", type: "article" });
}

export default async function DaybookPost({ params }: { params: Promise<{ slug: string }> }) {
  const e = getEntry((await params).slug);
  if (!e) notFound();
  return (
    <Shell current="blog" updated={e.updated ?? daybookIndex.updated}>
      <article className="vellum prose-panel post" aria-labelledby="post-title">
        <header className="post-head">
          <p className="stamp">
            <span>{numberStamp(e.number)}</span>
            <span aria-hidden="true"> · </span>
            <Link href={`/blog/category/${e.stamp}/`}>{stamps[e.stamp].label}</Link>
            {e.date && (
              <>
                <span aria-hidden="true"> · </span>
                <time dateTime={e.date}>{formatDate(e.date).toUpperCase()}</time>
              </>
            )}
          </p>
          <h1 id="post-title">{e.title}</h1>
          <p className="post-standfirst">{e.standfirst}</p>
        </header>
        {e.body ? (
          <div className="post-body dropcap">
            {e.body.map((p, i) =>
              p.startsWith("> ") ? (
                <blockquote key={i} className="pull">
                  <p>
                    <Rich text={p.slice(2)} />
                  </p>
                </blockquote>
              ) : (
                <p key={i}>
                  <Rich text={p} />
                </p>
              ),
            )}
          </div>
        ) : (
          <div className="draft-wrap">
            <DraftMark>Entry body pending · content task · not in the package</DraftMark>
          </div>
        )}
      </article>
      <div className="post-close">
        <hr className="rule" />
        <p>{daybookIndex.postClose}</p>
      </div>
      <LettersPanel id="letters" />
      <JsonLd data={postingJsonLd(e)} />
    </Shell>
  );
}
