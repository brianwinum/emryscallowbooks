import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Seal } from "@/components/Marks";
import { SectionLabel } from "@/components/SectionLabel";
import { DraftMark } from "@/components/DraftMark";
import { Rich } from "@/components/Rich";
import { JsonLd } from "@/components/JsonLd";
import { about } from "@/content/about";
import { config } from "@/content/config";
import { ogImages, canonical, personJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description: about.bio,
  alternates: canonical("/about"),
  openGraph: { images: ogImages(), url: "/about", title: "About · Emrys Callow" },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader current="/about" />
      <main id="main" className="page-top">
        <SectionLabel as="h1">{about.label}</SectionLabel>
        <section className="about-intro" aria-label="The author">
          <Seal size={84} />
          <p className="about-bio">{about.bio}</p>
        </section>

        {/*
          PROPOSED — "On the research" (build handoff appendix).
          Owner's approval required before this ships (config.researchApproved).
        */}
        <section className="vellum prose-panel dropcap" aria-labelledby="research-heading">
          {!config.researchApproved && (
            <div className="draft-wrap">
              <DraftMark>Proposed · awaiting owner approval</DraftMark>
            </div>
          )}
          <h2 id="research-heading">{about.research.heading}</h2>
          {about.research.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>
              <Rich text={p} />
            </p>
          ))}
        </section>

        <section className="press" aria-labelledby="press-heading">
          <h2 id="press-heading">{about.press.heading}</h2>
          <p>{about.press.text}</p>
          {/* Rights line ships only once the mailbox exists (spec §7). */}
          {config.rightsMailboxLive && (
            <p>
              {about.press.rightsLabel} <a href={`mailto:${about.press.rightsEmail}`}>{about.press.rightsEmail}</a>
            </p>
          )}
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={personJsonLd()} />
    </>
  );
}
