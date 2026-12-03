import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { ContactForm } from "@/components/ContactForm";
import { DraftMark } from "@/components/DraftMark";
import { LettersOffer } from "@/components/LettersOffer";
import { contact } from "@/content/pages";
import { config, AUTHOR_MAILBOX, PRESS_URL } from "@/content/config";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Contact", description: contact.line, path: "/contact/", og: "seal" });

type Status = "idle" | "success" | "invalid" | "error";

/** §7.10 — ships when hello@emryscallowbooks.com exists (LAUNCH BLOCKER 3, config.authorMailboxLive). */
export default async function ContactPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const initial: Status = status === "sent" ? "success" : status === "invalid" ? "invalid" : status === "error" ? "error" : "idle";
  return (
    <Shell updated={contact.updated}>
      <header className="page-head">
        <p className="eyebrow">{contact.eyebrow}</p>
        <h1>{contact.headline}</h1>
        <p className="page-line">{contact.line}</p>
        {!config.authorMailboxLive && <DraftMark>Mailbox pending · page ships when hello@ exists</DraftMark>}
      </header>
      <ContactForm initialStatus={initial} />
      <section className="contact-direct">
        <p>
          {contact.directBefore}
          <a href={`mailto:${AUTHOR_MAILBOX}`}>{AUTHOR_MAILBOX}</a>
        </p>
        <p>{contact.replies}</p>
      </section>
      <section className="routing" aria-labelledby="routing-heading">
        <p>
          <strong id="routing-heading">{contact.routingHeading}</strong> — {contact.routingText}
          <a href={PRESS_URL} rel="noopener">
            {contact.routingLink}
          </a>
          .
        </p>
      </section>
      <LettersOffer />
    </Shell>
  );
}
