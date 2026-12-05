import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Band, SectionHead } from "@/components/Shell";
import { ArtSlot } from "@/components/ArtSlot";
import { Cover } from "@/components/Cover";
import { Seal, SeriesMark } from "@/components/Marks";
import { LettersBlock } from "@/components/LettersBlock";
import { JoinForm } from "@/components/JoinForm";
import { DraftMark, Slot } from "@/components/DraftMark";
import { Rich } from "@/components/Rich";
import { NoBreakWords } from "@/components/NoBreakWords";
import { JsonLd } from "@/components/JsonLd";
import { home, seo, bio, formatDate } from "@/content/pages";
import { config } from "@/content/config";
import { featuredBook, announcedSeries, booksInSeries, bookPath, seriesPath, type Series } from "@/content/catalogue";
import { entriesNewestFirst, entryPath, hasPage, stamps } from "@/content/daybook";
import { show, publishedEpisodes, episodePath } from "@/content/podcast";
import { pageMeta, personJsonLd, bookJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: seo.homeTitle, absoluteTitle: true, description: seo.homeDescription, path: "/", og: "home" });

function latestOf(s: Series) {
  const bs = booksInSeries(s).filter((b) => b.published);
  return { latest: bs[bs.length - 1], count: bs.length };
}
const countLine = (n: number) => `${n} ${n === 1 ? "BOOK" : "BOOKS"}`;

export default function Home() {
  const book = featuredBook();
  const shelf = announcedSeries();
  const entries = entriesNewestFirst().slice(0, 3);
  const eps = publishedEpisodes().slice(0, 3);
  const live = show.state === "live" && eps.length > 0;
  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* 1 — hero */}
        <section className="hero" aria-labelledby="hero-name">
          <div className="hero-art">
            <ArtSlot art={home.hero.art} sizes="61vw" priority label="HERO ART · barrow-door painting · wide crop" />
          </div>
          <div className="hero-fade" aria-hidden="true" />
          <div className="container">
            <div className="hero-text">
              <p className="eyebrow">{home.hero.eyebrow}</p>
              <h1 id="hero-name" className="hero-name">
                {home.hero.name.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </h1>
              {config.tagline && <p className="hero-tagline">{config.tagline}</p>}
              {config.tagline && !config.taglineApproved && <DraftMark>Tagline pending · owner choosing (launch blocker 1)</DraftMark>}
              <p className="hero-desc">{home.hero.descriptor}</p>
              <div className="hero-ctas">
                <a className="btn btn-primary" href="#latest">
                  {home.hero.primaryCta}
                </a>
                <a className="btn btn-ghost" href="#letters">
                  {home.hero.secondaryCta}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2 — the latest book */}
        {book && (
          <Band b="b" id="latest" labelledBy="latest-h">
            <p className="eyebrow">{home.latest.eyebrow}</p>
            <div className="latest-grid">
              <Link href={bookPath(book)} tabIndex={-1} aria-hidden="true">
                <Cover book={book} sizes="(max-width: 760px) 220px, 340px" />
              </Link>
              <div>
                <h2 id="latest-h" className="h-title">
                  {book.featuredHeadline}
                </h2>
                {book.featuredBlurb.map((p) => (
                  <p key={p.slice(0, 24)} className="lead">
                    <Rich text={p} />
                  </p>
                ))}
                <div className="cta-row">
                  <Link className="btn btn-primary" href={bookPath(book)}>
                    {home.latest.cta}
                  </Link>
                  <span className="meta">{book.featuredNote}</span>
                </div>
              </div>
            </div>
          </Band>
        )}

        {/* 3 — the shelf */}
        <Band labelledBy="shelf-h">
          <SectionHead
            eyebrow={home.shelf.eyebrow}
            title={home.shelf.headline}
            id="shelf-h"
            link={
              <Link className="tlink" href="/books/">
                {home.shelf.link}
              </Link>
            }
          />
          {shelf.length === 1 ? (
            (() => {
              const s = shelf[0];
              const { latest, count } = latestOf(s);
              return (
                <article className="shelf-one" aria-labelledby={`shelf-${s.slug}`}>
                  <div className="shelf-main">
                    <SeriesMark art={s.mark} size={72} />
                    <div>
                      <h3 id={`shelf-${s.slug}`} className="shelf-name">
                        <NoBreakWords text={s.displayName} />
                      </h3>
                      <p className="body">{s.promise}</p>
                      <Link className="tlink" href={seriesPath(s)}>
                        {home.shelf.enter}
                      </Link>
                    </div>
                  </div>
                  {latest && (
                    <div className="shelf-side">
                      <Link href={bookPath(latest)} className="shelf-latest">
                        <Cover book={latest} sizes="56px" label={false} />
                        <span>
                          <span className="label">{home.shelf.latest}</span>
                          <br />
                          <span className="title">{latest.title}</span>
                        </span>
                      </Link>
                      <span className="label">{countLine(count)}</span>
                    </div>
                  )}
                </article>
              );
            })()
          ) : (
            <div className="shelf-grid">
              {shelf.map((s) => {
                const { latest, count } = latestOf(s);
                return (
                  <article key={s.slug} className="shelf-panel" aria-labelledby={`shelf-${s.slug}`}>
                    <SeriesMark art={s.mark} size={56} />
                    <h3 id={`shelf-${s.slug}`} className="shelf-name">
                      <NoBreakWords text={s.displayName} />
                    </h3>
                    <p className="body">{s.promise}</p>
                    {latest && (
                      <p className="meta">
                        {home.shelf.latest} · <em>{latest.title}</em> · {countLine(count)}
                      </p>
                    )}
                    <Link className="tlink" href={seriesPath(s)}>
                      {home.shelf.enter}
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </Band>

        {/* 4 — from the Daybook */}
        {entries.length > 0 && (
          <Band b="b" labelledBy="daybook-h">
            <SectionHead
              eyebrow={home.daybook.eyebrow}
              title={home.daybook.headline}
              id="daybook-h"
              link={
                <Link className="tlink" href="/blog/">
                  {home.daybook.link}
                </Link>
              }
            />
            <ul className="cards" role="list">
              {entries.map((e) => (
                <li key={e.slug} className="card">
                  <div className="card-top">
                    <Link className="stamp" href={`/blog/category/${e.stamp}/`}>
                      {stamps[e.stamp].label}
                    </Link>
                    <span>{e.readingTime}</span>
                  </div>
                  <h3 className="h-card">{hasPage(e) ? <Link href={entryPath(e)}>{e.title}</Link> : e.title}</h3>
                  <p className="body">{e.standfirst}</p>
                  {e.status === "draft" && <DraftMark>Draft · awaiting approval</DraftMark>}
                  {e.status === "pending" && <DraftMark>Text not yet supplied</DraftMark>}
                  <p className="card-foot">
                    {home.daybook.updated} {e.updated ? <time dateTime={e.updated}>{formatDate(e.updated)}</time> : <Slot>[date]</Slot>}
                  </p>
                </li>
              ))}
            </ul>
          </Band>
        )}

        {/* 5 — the Black Ledger */}
        <Band labelledBy="ledger-h">
          {live ? (
            <>
              <SectionHead
                eyebrow={home.podcast.eyebrow}
                title={show.displayName}
                id="ledger-h"
                link={
                  <Link className="tlink" href="/podcast/">
                    {home.podcast.allEpisodes}
                  </Link>
                }
              />
              <div className="podcast-announced">
                <ArtSlot art={show.art} sizes="(max-width: 760px) 100vw, 480px" label="SHOW ART · 3000×3000" className="series-art" />
                <div>
                  <ul className="row-list" role="list">
                    {eps.map((e) => (
                      <li key={e.slug} className="ruled-section">
                        <span className="label">Nº {e.number}</span> <span className="stamp">{e.pillar}</span>
                        <h3 className="h-card">
                          <Link href={episodePath(e)}>{e.title}</Link>
                        </h3>
                        {e.runtime && <span className="meta">{e.runtime}</span>}
                      </li>
                    ))}
                  </ul>
                  {show.platforms.length > 0 && (
                    <p className="meta">
                      {home.podcast.listenOn}{" "}
                      {show.platforms.map((p, i) => (
                        <span key={p.label}>
                          {i > 0 && " · "}
                          <a href={p.href} rel="noopener">
                            {p.label}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="podcast-announced">
              <div>
                <p className="eyebrow">{home.podcast.eyebrow}</p>
                <h2 id="ledger-h" className="h-title">
                  {show.displayName}
                </h2>
                <p className="lead">{show.line}</p>
              </div>
              <div className="join-box">
                <p className="italic-line">{show.announced}</p>
                <JoinForm id="ledger-join" />
              </div>
            </div>
          )}
        </Band>

        {/* 6 — about */}
        <Band b="b" labelledBy="about-h">
          <div className="about-band">
            <Seal size={132} />
            <div>
              <p className="eyebrow">{home.about.eyebrow}</p>
              <h2 id="about-h" className="h-sub">
                {home.about.headline}
              </h2>
              <p className="body">{bio}</p>
              <Link className="tlink" href="/about/">
                {home.about.link}
              </Link>
            </div>
          </div>
        </Band>

        {/* 7 — letters */}
        <LettersBlock id="letters" />
      </main>
      <SiteFooter />
      <JsonLd data={personJsonLd()} />
      {book && <JsonLd data={bookJsonLd(book)} />}
    </>
  );
}
