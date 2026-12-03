import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { LettersPanel } from "@/components/LettersPanel";
import { DraftMark } from "@/components/DraftMark";
import { podcastPage, formatDate } from "@/content/pages";
import { SHOW_DRAFT_MARKERS } from "@/content/config";
import { episodes, show, episodePath } from "@/content/podcast";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
/**
 * Episode pages exist only for published episodes. Pre-launch builds also
 * render the unrecorded seed episodes as template previews (unlisted,
 * marked) so the template — transcript block included — can be reviewed.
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
      <header className="page-head episode-head">
        {!e.published && <DraftMark>Template preview · episode not recorded · unlisted</DraftMark>}
        <p className="stamp">
          <span>{show.displayName}</span>
          <span aria-hidden="true"> · </span>
          <span>{e.number}</span>
          <span aria-hidden="true"> · </span>
          <span>{e.pillar}</span>
        </p>
        <h1>{e.title}</h1>
        <p className="stamp stamp-quiet">
          {e.date ? <time dateTime={e.date}>{formatDate(e.date).toUpperCase()}</time> : <span>DATE AT RELEASE</span>}
          <span aria-hidden="true"> · </span>
          <span>{e.runtime ?? "RUNTIME AT RELEASE"}</span>
        </p>
      </header>
      <section className="episode-audio" aria-label="Listen">
        {e.audioUrl ? (
          <audio controls preload="none" src={e.audioUrl}>
            <a href={e.audioUrl}>Download the episode audio</a>
          </audio>
        ) : (
          <p className="stamp stamp-quiet">AUDIO FROM THE HOST FEED AT RELEASE</p>
        )}
      </section>
      <p className="episode-desc">{e.description}</p>
      <article className="vellum prose-panel transcript" aria-labelledby="transcript-heading">
        <h2 id="transcript-heading">Transcript</h2>
        {e.transcript ? (
          e.transcript.map((p, i) => <p key={i}>{p}</p>)
        ) : (
          <div className="draft-wrap">
            <DraftMark>Transcript block · fills from the episode&apos;s full transcript at release</DraftMark>
          </div>
        )}
      </article>
      <LettersPanel id="letters" />
    </Shell>
  );
}
