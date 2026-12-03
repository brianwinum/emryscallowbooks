import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { Seal } from "@/components/Marks";
import { LettersPanel } from "@/components/LettersPanel";
import { JsonLd } from "@/components/JsonLd";
import { podcastPage, formatDate } from "@/content/pages";
import { show, publishedEpisodes, episodePath } from "@/content/podcast";
import { pageMeta, podcastJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: show.name, description: show.line, path: "/podcast/", og: "show" });

export default function PodcastIndex() {
  const eps = publishedEpisodes();
  const live = show.state === "live" && eps.length > 0;
  return (
    <Shell current="podcast" updated={podcastPage.updated}>
      <header className="page-head podcast-head">
        <Seal size={96} />
        <p className="eyebrow">{show.eyebrow}</p>
        <h1>{show.displayName}</h1>
        <p className="page-line">{show.line}</p>
        {!live && <p className="page-line page-line-quiet">{show.announced}</p>}
        {live && show.platforms.length > 0 && (
          <ul className="listen-row" aria-label="Listen on">
            {show.platforms.map((p) => (
              <li key={p.href}>
                <a className="stamp" href={p.href} rel="noopener">
                  {p.label.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>
      {live && (
        <ol className="entries">
          {eps.map((e) => (
            <li key={e.slug} className="entry">
              <p className="stamp entry-stamps">
                <span>{e.number}</span>
                <span aria-hidden="true"> · </span>
                <span>{e.pillar}</span>
                {e.date && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <time dateTime={e.date}>{formatDate(e.date).toUpperCase()}</time>
                  </>
                )}
              </p>
              <h2 className="entry-title">
                <Link href={episodePath(e)}>{e.title}</Link>
              </h2>
              <p className="entry-standfirst">{e.description}</p>
            </li>
          ))}
        </ol>
      )}
      <LettersPanel id="letters" />
      <JsonLd data={podcastJsonLd()} />
    </Shell>
  );
}
