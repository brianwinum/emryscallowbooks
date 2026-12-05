import type { Metadata } from "next";
import { Shell, Band } from "@/components/Shell";
import { DraftMark } from "@/components/DraftMark";
import { editorial, formatDate } from "@/content/pages";
import { config, AUTHOR_MAILBOX } from "@/content/config";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Editorial Policy", description: editorial.standfirst, path: "/editorial-policy/", og: "seal" });

/** §17 — drafted in full; owner approval before it ships. The log is data-driven (content/pages.ts › editorial.corrections). */
export default function EditorialPolicy() {
  return (
    <Shell updated={editorial.updated}>
      <Band pad="head">
        <p className="eyebrow">{editorial.eyebrow}</p>
        <h1 className="h1">{editorial.headline}</h1>
        <p className="lead" style={{ marginTop: 20 }}>
          {editorial.standfirst}
        </p>
        {!config.editorialPolicyApproved && <DraftMark>Draft · approval needed before it ships (§20)</DraftMark>}
      </Band>
      <Band b="b" label="The policy">
        <div className="measure-760" style={{ marginLeft: 0 }}>
          {editorial.sections.map((s, i) => (
            <section key={s.heading} className="ruled-section" style={i === 0 ? { borderTop: 0, paddingTop: 0 } : undefined}>
              <h2 className="h-card">{s.heading}</h2>
              <p className="body">{s.text}</p>
            </section>
          ))}
        </div>
      </Band>
      <Band labelledBy="log-h">
        <p className="eyebrow">{editorial.logEyebrow}</p>
        <h2 id="log-h" className="h2">
          {editorial.correctionsHeading}
        </h2>
        <p className="body" style={{ marginTop: 16, maxWidth: 760 }}>
          {editorial.correctionsIntro}
        </p>
        <table className="corrections">
          <thead>
            <tr>
              <th scope="col">{editorial.tableDate}</th>
              <th scope="col">{editorial.tableWhat}</th>
            </tr>
          </thead>
          <tbody>
            {editorial.corrections.length ? (
              editorial.corrections.map((c) => (
                <tr key={c.date + c.text}>
                  <td>
                    <time dateTime={c.date}>{formatDate(c.date)}</time>
                  </td>
                  <td>{c.text}</td>
                </tr>
              ))
            ) : (
              <tr className="empty">
                <td colSpan={2}>{editorial.correctionsEmpty}</td>
              </tr>
            )}
          </tbody>
        </table>
        <p className="body">
          {editorial.closingBefore}
          <a className="ulink" href={`mailto:${AUTHOR_MAILBOX}`}>
            {AUTHOR_MAILBOX}
          </a>
          {editorial.closingAfter}
        </p>
      </Band>
    </Shell>
  );
}
