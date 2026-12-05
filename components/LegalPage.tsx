import { Shell, Band } from "./Shell";
import { DraftMark } from "./DraftMark";
import type { LegalDoc } from "@/content/legal";
import { legalPage } from "@/content/pages";
import { config } from "@/content/config";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <Shell updated={doc.updated}>
      <Band pad="head">
        <p className="eyebrow">{legalPage.eyebrow}</p>
        <h1 className="h1">{doc.title}</h1>
        {!config.legalApproved && <DraftMark>Scaffolded draft · owner confirms final text (§20)</DraftMark>}
      </Band>
      <Band b="b">
        <div className="measure-760">
          <p className="lead">{doc.intro}</p>
          {doc.sections.map((s) => (
            <section key={s.heading} className="ruled-section">
              <h2 className="h-card">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 32)} className="body">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </Band>
    </Shell>
  );
}
