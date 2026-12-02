import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ArtSlot } from "@/components/ArtSlot";
import { Cover } from "@/components/Cover";
import { Seal, Ring } from "@/components/Marks";
import { SectionLabel } from "@/components/SectionLabel";
import { LettersPanel } from "@/components/LettersPanel";
import { DraftMark } from "@/components/DraftMark";
import { Rich } from "@/components/Rich";
import { NoBreakWords } from "@/components/NoBreakWords";
import { JsonLd } from "@/components/JsonLd";
import { hero, featuredBook, seriesShelf, aboutTeaser } from "@/content/home";
import { config } from "@/content/config";
import { metaDescription } from "@/content/book";
import { ogImages, canonical, personJsonLd, bookJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Emrys Callow — Historical Fiction & Horror · Black Barrow Press" },
  alternates: canonical("/"),
  openGraph: { images: ogImages(), description: metaDescription, url: "/", title: "Emrys Callow — Historical Fiction & Horror · Black Barrow Press" },
};

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <ArtSlot art={hero.art} sizes="100vw" priority />
        <div className="hero-scrim" aria-hidden="true" />
        <SiteHeader />
        <div className="hero-text">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-name">{hero.name}</h1>
          {config.tagline && <p className="hero-tagline">{config.tagline}</p>}
          {config.tagline && !config.taglineApproved && <DraftMark>Tagline pending · draft line · owner to confirm</DraftMark>}
          <p className="hero-subline">{hero.subline}</p>
          <div className="hero-ctas">
            <a className="btn btn-wax" href="#featured">
              {hero.primaryCta}
            </a>
            <a className="btn btn-iron" href="#letters">
              {hero.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      <main id="main">
        <section id="featured" className="vellum featured" aria-labelledby="featured-heading">
          <Cover sizes="(max-width: 640px) 200px, (max-width: 1100px) 260px, 320px" />
          <div className="featured-body">
            <p className="eyebrow">{featuredBook.eyebrow}</p>
            <h2 id="featured-heading">{featuredBook.heading}</h2>
            {featuredBook.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <div className="featured-cta">
              <Link className="btn btn-wax" href={featuredBook.href}>
                <span>
                  <Rich text={featuredBook.cta} />
                </span>
              </Link>
              <span className="featured-note">{featuredBook.note}</span>
            </div>
          </div>
        </section>

        <section className="series" aria-labelledby="series-label">
          <SectionLabel id="series-label">THE SERIES</SectionLabel>
          <div className="shelf">
            {seriesShelf.map((s) => (
              <article key={s.id} className="series-panel" aria-labelledby={`series-${s.id}`}>
                <ArtSlot art={s.art} sizes="(max-width: 640px) 100vw, 1100px" />
                <div className="series-scrim" aria-hidden="true" />
                <div className="series-text">
                  <Ring size={54} />
                  <h3 id={`series-${s.id}`}>
                    <NoBreakWords text={s.title} />
                  </h3>
                  <p>{s.description}</p>
                  <p className="book-line">
                    <Rich text={s.bookLine} />
                  </p>
                  <Link className="btn btn-iron" href={s.href}>
                    {s.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-band" aria-label="About the author">
          <Seal size={84} />
          <p>{aboutTeaser.text}</p>
          <Link className="text-link" href="/about">
            {aboutTeaser.cta}
          </Link>
        </section>

        <LettersPanel id="letters" />
      </main>
      <SiteFooter />
      <JsonLd data={personJsonLd()} />
      <JsonLd data={bookJsonLd()} />
    </>
  );
}
