import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { DraftMark } from "./DraftMark";
import type { LegalSection } from "@/content/legal";
import { config } from "@/content/config";

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="page-top legal">
        <article className="vellum prose-panel">
          {!config.legalApproved && (
            <div className="draft-wrap">
              <DraftMark>Draft · owner to confirm final text before launch</DraftMark>
            </div>
          )}
          <h1>{title}</h1>
          <p>{intro}</p>
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="legal-h">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
