import type { Metadata } from "next";
import Link from "next/link";
import { Shell, Band } from "@/components/Shell";
import { Seal } from "@/components/Marks";
import { ArtSlot } from "@/components/ArtSlot";
import { LettersBlock } from "@/components/LettersBlock";
import { JsonLd } from "@/components/JsonLd";
import { podcastPage, formatDate } from "@/content/pages";
import { show, publishedEpisodes, episodePath } from "@/content/podcast";
import { pageMeta, podcastJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: show.name, description: show.line, path: "/podcast/", og: "show" });

/** §12.1 — two states, one layout: announced (launch) and live. */
export default function PodcastIndex() {
  const eps = publishedEpisodes();
  const live = show.state === "live" && eps.length > 0;
  return (
    <Shell current="podcast" updated={podcastPage.updated}>
      <Band pad="head" labelledBy="pod-h">
        <div className="podcast-head">
          {live ? <ArtSlot art={show.art} sizes="220px" label="SHOW ART" className="show-art show-art-head" /> : <Seal size={108} />}
          <p className="eyebrow">{show.eyebrow}</p>
          <h1 id="pod-h" className="h1">
            {show.displayName}
          </h1>
          <p className="lead">{show.line}</p>
          {!live && <p className="italic-line">{show.announced}</p>}
          {live && show.platforms.length > 0 && (
            <p className="meta-row" style={{ marginTop: 24 }}>
              {show.platforms.map((p) => (
                <a key={p.href} className="stamp" href={p.href} rel="noopener">
                  {p.label.toUpperCase()}
                </a>
              ))}
            </p>
          )}
        </div>
      </Band>
      {live && (
        <Band b="b" label={podcastPage.episodes}>
          <ul className="row-list" role="list">
            {eps.map((e) => (
              <li key={e.slug} className="row">
                <div className="row-meta">
                  <span className="label">
                    {podcastPage.episodeLabel} {e.number}
                  </span>
                  <span className="stamp">{e.pillar}</span>
                </div>
                <div className="row-main">
                  <h2 className="h-list">
                    <Link href={episodePath(e)}>{e.title}</Link>
                  </h2>
                  <p className="body">{e.description}</p>
                </div>
                <div className="row-aside">
                  {e.runtime && <span>{e.runtime}</span>}
                  {e.date && <time dateTime={e.date}>{formatDate(e.date)}</time>}
                </div>
              </li>
            ))}
          </ul>
        </Band>
      )}
      <LettersBlock band={live ? "a" : "b"} />
      <JsonLd data={podcastJsonLd()} />
    </Shell>
  );
}
