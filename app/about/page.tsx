import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { Seal } from "@/components/Marks";
import { SectionLabel } from "@/components/SectionLabel";
import { DraftMark } from "@/components/DraftMark";
import { LettersPanel } from "@/components/LettersPanel";
import { Rich } from "@/components/Rich";
import { JsonLd } from "@/components/JsonLd";
import { about } from "@/content/pages";
import { config, PRESS_URL } from "@/content/config";
import { pageMeta, personJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "About", description: about.bio, path: "/about/", og: "seal" });

export default function AboutPage() {
  return (
    <Shell current="about" updated={about.updated}>
      <SectionLabel as="h1">{about.label}</SectionLabel>
      <section className="about-intro" aria-labelledby="author-heading">
        <Seal size={150} className="seal-large" />
        <h2 id="author-heading" className="small-head">{about.authorHeading}</h2>
        <p className="about-bio">{about.bio}</p>
      </section>

      {/* PROPOSED — "On the research" (§7.7). Owner approval required before it ships (config.researchApproved). */}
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

      <section className="press" aria-label="The imprint">
        <p>
          {about.closingBefore}
          <a href={PRESS_URL} rel="noopener">
            {about.closingLink}
          </a>
          {about.closingAfter}
        </p>
        {/* The rights-email line joins only when the press mailbox exists (§7.7, config.pressRightsMailboxLive). */}
      </section>
      <LettersPanel id="letters" />
      <JsonLd data={personJsonLd()} />
    </Shell>
  );
}
