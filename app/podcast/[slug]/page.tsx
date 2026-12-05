import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, Band } from "@/components/Shell";
import { LettersBlock } from "@/components/LettersBlock";
import { JsonLd } from "@/components/JsonLd";
import { podcastPage, daybookIndex, formatDate } from "@/content/pages";
import { episodes, show, episodePath } from "@/content/podcast";
import { pageMeta, episodeJsonLd } from "@/lib/seo";

export const dynamicParams = false;
/** Episode pages exist only for published episodes (audio URL + transcript in the record). */
export const generateStaticParams = () => episodes.filter((e) => e.published).map((e) => ({ slug: e.slug }));

const find = (slug: string) => episodes.find((e) => e.slug === slug && e.published);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = find((await params).slug);
  if (!e) return {};
  return pageMeta({ title: `${e.title} — ${show.name}`, description: e.description, path: episodePath(e), og: "show" });
}

export default async function EpisodePage({ params }: { params: Promise<{ slug: string }> }) {
  const e = find((await params).slug);
  if (!e) notFound();
  return (
    <Shell current="podcast" updated={e.date ?? podcastPage.updated}>
      <Band pad="head" labelledBy="ep-h">
        <div className="measure-720">
          <Link className="back" href="/podcast/">
            {podcastPage.back}
          </Link>
          <div className="meta-row">
            <span className="label">
              {podcastPage.episodeLabel} {e.number}
            </span>
            <span className="stamp">{e.pillar}</span>
            {e.date && (
              <span className="label">
                <time dateTime={e.date}>{formatDate(e.date)}</time>
              </span>
            )}
            {e.runtime && <span className="label">{e.runtime}</span>}
          </div>
          <h1 id="ep-h" className="h1">
            {e.title}
          </h1>
          <p className="entry-standfirst">{e.description}</p>
          {e.audioUrl && (
            <div className="player">
              <audio controls preload="none" src={e.audioUrl}>
                <a href={e.audioUrl}>Download the episode audio</a>
              </audio>
            </div>
          )}
        </div>
      </Band>
      {e.transcript && (
      <Band b="b" labelledBy="tr-h">
        <div className="measure-720">
          <h2 id="tr-h" className="eyebrow">
            {podcastPage.transcript}
          </h2>
          <div className="longform">
            {e.transcript.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </Band>
      )}
      <LettersBlock headline={daybookIndex.footHeadline} />
      <JsonLd data={episodeJsonLd(e)} />
    </Shell>
  );
}
