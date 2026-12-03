import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageStrip } from "@/components/PageStrip";
import { ArtSlot } from "@/components/ArtSlot";
import { Cover } from "@/components/Cover";
import { Seal, Knot } from "@/components/Marks";
import { SectionLabel } from "@/components/SectionLabel";
import { LettersPanel } from "@/components/LettersPanel";
import { DraftMark } from "@/components/DraftMark";
import { Rich } from "@/components/Rich";
import { NoBreakWords } from "@/components/NoBreakWords";
import { JsonLd } from "@/components/JsonLd";
import { home, seo } from "@/content/pages";
import { config } from "@/content/config";
import { featuredBook, series, bookPath, seriesPath } from "@/content/catalogue";
import { show } from "@/content/podcast";
import { pageMeta, personJsonLd, bookJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: seo.homeTitle, absoluteTitle: true, description: seo.homeDescription, path: "/", og: "home" });

export default function Home() {
  const book = featuredBook();
  const shelf = series; // announced series only
  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <ArtSlot art={home.hero.art} sizes="100vw" priority />
        <div className="hero-scrim" aria-hidden="true" />
        <SiteHeader />
        <div className="hero-text">
          <p className="eyebrow">{home.hero.eyebrow}</p>
          <h1 id="hero-name">{home.hero.name}</h1>
          {config.tagline && <p className="hero-tagline">{config.tagline}</p>}
          {config.tagline && !config.taglineApproved && <DraftMark>Tagline pending · draft line · owner choosing</DraftMark>}
          <p className="hero-subline">{home.hero.descriptor}</p>
          <div className="hero-ctas">
            <a className="btn btn-wax" href="#featured">
              {home.hero.primaryCta}
            </a>
            <a className="btn btn-iron" href="#letters">
              {home.hero.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      <main id="main">
        <section id="featured" className="vellum featured" aria-labelledby="featured-heading">
          <Cover book={book} sizes="(max-width: 640px) 200px, (max-width: 1100px) 260px, 320px" />
          <div className="featured-body">
            <p className="eyebrow">{home.featuredEyebrow}</p>
            <h2 id="featured-heading">{book.featuredHeadline}</h2>
            {book.featuredBlurb.map((p) => (
              <p key={p.slice(0, 24)}>
                <Rich text={p} />
              </p>
            ))}
            <div className="featured-cta">
              <Link className="btn btn-wax" href={bookPath(book)}>
                <span>
                  <Rich text={home.featuredCta} />
                </span>
              </Link>
              <span className="featured-note">{book.featuredNote}</span>
            </div>
          </div>
        </section>

        <p className="listen-strip">
          <span>{show.listenStrip}</span>{" "}
          <Link className="listen-link" href="/podcast/">
            <span aria-hidden="true">[ </span>
            {show.listenCta}
            <span aria-hidden="true"> ]</span>
          </Link>
        </p>

        <section className="series" aria-labelledby="series-label">
          <SectionLabel id="series-label">{home.seriesLabel}</SectionLabel>
          <div className="shelf">
            {shelf.map((s) => (
              <article key={s.slug} className="series-panel" aria-labelledby={`series-${s.slug}`}>
                <ArtSlot art={s.art} sizes="(max-width: 640px) 100vw, 1100px" />
                <div className="series-scrim" aria-hidden="true" />
                <div className="series-text">
                  <Knot size={54} />
                  <h3 id={`series-${s.slug}`}>
                    <NoBreakWords text={s.displayName} />
                  </h3>
                  <p>{s.promise}</p>
                  <p className="book-line">
                    <Rich text={s.shelfBookLine} />
                  </p>
                  <Link className="btn btn-iron" href={seriesPath(s)}>
                    {home.seriesCta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-band" aria-label="About the author">
          <Seal size={84} />
          <p>{home.aboutTeaser}</p>
          <Link className="text-link" href="/about/">
            {home.aboutCta}
          </Link>
        </section>

        <LettersPanel id="letters" />
      </main>
      <PageStrip updated={home.updated} />
      <SiteFooter />
      <JsonLd data={personJsonLd()} />
      <JsonLd data={bookJsonLd(book)} />
    </>
  );
}
