import type { Metadata } from "next";
import { Shell, Band } from "@/components/Shell";
import { ContactForm } from "@/components/ContactForm";
import { DraftMark } from "@/components/DraftMark";
import { contact } from "@/content/pages";
import { config, AUTHOR_MAILBOX, PRESS_URL } from "@/content/config";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Contact", description: contact.line, path: "/contact/", og: "seal" });

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const initial = status === "sent" ? "success" : status === "invalid" ? "invalid" : status === "error" ? "error" : "idle";
  return (
    <Shell updated={contact.updated}>
      <Band pad="head">
        <p className="eyebrow">{contact.eyebrow}</p>
        <h1 className="h1">{contact.headline}</h1>
        <p className="lead" style={{ marginTop: 20 }}>
          {contact.line}
        </p>
      </Band>
      <Band b="b" label="Write">
        <div className="contact-grid">
          <ContactForm initialStatus={initial} />
          <aside className="contact-aside">
            <p className="body">
              {contact.directBefore}
              <a className="ulink" href={`mailto:${AUTHOR_MAILBOX}`}>
                {AUTHOR_MAILBOX}
              </a>
            </p>
            {!config.authorMailboxLive && <DraftMark>Mailbox not yet live (launch blocker 3)</DraftMark>}
            <p className="body">{contact.replies}</p>
            <hr className="rule" />
            <h2 className="eyebrow">{contact.routingHeading}</h2>
            <p className="body cap-first">
              {contact.routingText}
              <a className="ulink" href={PRESS_URL} rel="noopener">
                {contact.routingLink}
              </a>
              .
            </p>
          </aside>
        </div>
      </Band>
    </Shell>
  );
}
