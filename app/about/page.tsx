import type { Metadata } from "next";
import Link from "next/link";
import { Shell, Band } from "@/components/Shell";
import { Seal } from "@/components/Marks";
import { DraftMark } from "@/components/DraftMark";
import { Rich } from "@/components/Rich";
import { JsonLd } from "@/components/JsonLd";
import { about } from "@/content/pages";
import { config, PRESS_URL } from "@/content/config";
import { pageMeta, personJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "About", description: about.bio, path: "/about/", og: "seal" });

/** §14 — the author, plainly, with the seal for a face. No image of a person anywhere. */
export default function AboutPage() {
  return (
    <Shell current="about" updated={about.updated}>
      <Band pad="head" labelledBy="about-h">
        <div className="about-top">
          <Seal size={260} className="about-seal" label="THE SEAL" />
          <div>
            <p className="eyebrow">{about.eyebrow}</p>
            <h1 id="about-h" className="h1">
              {about.authorHeading}
            </h1>
            <p className="about-bio">{about.bio}</p>
          </div>
        </div>
      </Band>
      <Band b="b" labelledBy="research-h">
        <div className="measure-760" style={{ marginLeft: 0 }}>
          <p className="eyebrow">{about.research.eyebrow}</p>
          <h2 id="research-h" className="h-sub" style={{ marginBottom: 24 }}>
            {about.research.heading}{" "}
            {!config.researchApproved && <DraftMark>Proposed · approval needed (§20)</DraftMark>}
          </h2>
          {about.research.paragraphs.map((p) => (
            <p key={p.slice(0, 30)} className="body" style={{ marginBottom: 18 }}>
              <Rich text={p} />
            </p>
          ))}
        </div>
      </Band>
      <Band pad="compact" label="The press">
        <p className="body">
          {about.closingBefore}
          <a className="ulink" href={PRESS_URL} rel="noopener">
            {about.closingLink}
          </a>
          {about.closingAfter}
        </p>
        <p style={{ marginTop: 20 }}>
          <Link className="tlink" href="/contact/">
            {about.writeLink}
          </Link>
        </p>
      </Band>
      <JsonLd data={personJsonLd()} />
    </Shell>
  );
}
