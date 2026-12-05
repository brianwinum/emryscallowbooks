import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, Band } from "@/components/Shell";
import { LettersBlock } from "@/components/LettersBlock";
import { DraftMark, Slot } from "@/components/DraftMark";
import { JsonLd } from "@/components/JsonLd";
import { podcastPage, daybookIndex, formatDate } from "@/content/pages";
import { SHOW_DRAFT_MARKERS } from "@/content/config";
import { episodes, show, episodePath } from "@/content/podcast";
import { pageMeta, episodeJsonLd } from "@/lib/seo";

export const dynamicParams = false;
/**
 * Episode pages exist only for published episodes. Pre-launch builds also
 * render the unrecorded seed episodes as template previews (unlisted,
 * marked, not in the sitemap) so the template can be reviewed.
 */
export const generateStaticParams = () => episodes.filter((e) => e.published || SHOW_DRAFT_MARKERS).map((e) => ({ slug: e.slug }));

const find = (slug: string) => episodes.find((e) => e.slug === slug && (e.published || SHOW_DRAFT_MARKERS));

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
          {!e.published && <DraftMark>Template preview · episode not recorded · unlisted</DraftMark>}
          <div className="meta-row">
            <span className="label">
              {podcastPage.episodeLabel} {e.number}
            </span>
            <span className="stamp">{e.pillar}</span>
            <span className="label">{e.date ? <time dateTime={e.date}>{formatDate(e.date)}</time> : <Slot>[date]</Slot>}</span>
            <span className="label">{e.runtime ?? <Slot>[runtime]</Slot>}</span>
          </div>
          <h1 id="ep-h" className="h1">
            {e.title}
          </h1>
          <p className="entry-standfirst">{e.description}</p>
          <div className="player">
            {e.audioUrl ? (
              <audio controls preload="none" src={e.audioUrl}>
                <a href={e.audioUrl}>Download the episode audio</a>
              </audio>
            ) : (
              <>
                <span className="label">{podcastPage.play}</span>
                <span className="player-track" aria-hidden="true" />
                <Slot>[audio from the host feed]</Slot>
              </>
            )}
          </div>
        </div>
      </Band>
      <Band b="b" labelledBy="tr-h">
        <div className="measure-720">
          <h2 id="tr-h" className="eyebrow">
            {podcastPage.transcript}
          </h2>
          <div className="longform">
            {e.transcript ? e.transcript.map((p, i) => <p key={i}>{p}</p>) : <p><Slot>[full transcript — every episode carries one]</Slot></p>}
          </div>
        </div>
      </Band>
      <LettersBlock headline={daybookIndex.footHeadline} />
      {e.published && <JsonLd data={episodeJsonLd(e)} />}
    </Shell>
  );
}
