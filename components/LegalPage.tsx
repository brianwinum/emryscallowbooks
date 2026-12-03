import { Shell } from "./Shell";
import { DraftMark } from "./DraftMark";
import { LettersOffer } from "./LettersOffer";
import type { LegalDoc } from "@/content/legal";
import { config } from "@/content/config";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <Shell updated={doc.updated} className="legal">
      <article className="vellum prose-panel">
        {!config.legalApproved && (
          <div className="draft-wrap">
            <DraftMark>Draft · owner to confirm final text before launch</DraftMark>
          </div>
        )}
        <h1>{doc.title}</h1>
        <p>{doc.intro}</p>
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="legal-h">{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </section>
        ))}
      </article>
      <LettersOffer />
    </Shell>
  );
}
