import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { DraftMark } from "@/components/DraftMark";
import { LettersOffer } from "@/components/LettersOffer";
import { editorial, formatDate } from "@/content/pages";
import { config, AUTHOR_MAILBOX } from "@/content/config";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Editorial Policy", description: editorial.standfirst, path: "/editorial-policy/", og: "seal" });

export default function EditorialPolicy() {
  return (
    <Shell updated={editorial.updated}>
      <header className="page-head">
        {!config.editorialPolicyApproved && <DraftMark>Approval · drafted copy · owner to approve before it ships</DraftMark>}
        <p className="eyebrow">EDITORIAL POLICY</p>
        <h1>{editorial.headline}</h1>
        <p className="page-line">{editorial.standfirst}</p>
      </header>
      <article className="vellum prose-panel policy">
        {editorial.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="legal-h">{s.heading}</h2>
            <p>{s.text}</p>
          </section>
        ))}
        <section aria-labelledby="corrections">
          <h2 id="corrections" className="legal-h">{editorial.correctionsHeading}</h2>
          <p>{editorial.correctionsIntro}</p>
          {editorial.corrections.length ? (
            <ol className="corrections">
              {editorial.corrections.map((c) => (
                <li key={c.date + c.text}>
                  <time className="stamp" dateTime={c.date}>{formatDate(c.date).toUpperCase()}</time> {c.text}
                </li>
              ))}
            </ol>
          ) : (
            <p className="empty-line">{editorial.correctionsEmpty}</p>
          )}
        </section>
        <p className="policy-close">
          {editorial.closingBefore}
          <a href={`mailto:${AUTHOR_MAILBOX}`}>{AUTHOR_MAILBOX}</a>
          {editorial.closingAfter}
        </p>
      </article>
      <LettersOffer />
    </Shell>
  );
}
