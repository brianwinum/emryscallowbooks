/**
 * DRAFT — the legal trio: Privacy, Terms, Accessibility (v3 handoff §18).
 * Scaffolded on the house legal recipe, adapted to this line's facts: Vercel
 * hosting, Purelymail mailboxes, the house Mautic sending (via Amazon SES),
 * cookie-free analytics, New York governing law, the letters cadence as it
 * actually runs, no postal address.
 *
 * NOT FINAL: the owner confirms all three texts before launch
 * (config.legalApproved — LAUNCH BLOCKER 5). Values held in PENDING are
 * PENDING slots — never fill them with guesses.
 */
import { AUTHOR_MAILBOX } from "./config";
import { formatDate } from "./pages";

export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[]; updated: string };

export const PENDING = {
  /** Set at launch (YYYY-MM-DD). Null = the "Effective …" sentence is held, never a literal placeholder. */
  effectiveDate: null as string | null,
};
const effective = () => (PENDING.effectiveDate ? ` Effective ${formatDate(PENDING.effectiveDate)}.` : "");

const LEGAL_UPDATED = "2026-12-05";

export const privacy: LegalDoc = {
  title: "Privacy",
  intro: `This notice explains what Black Barrow Press collects through emryscallowbooks.com and what it does with it.${effective()}`,
  updated: LEGAL_UPDATED,
  sections: [
    {
      heading: "What we collect",
      paragraphs: [
        "If you join the letters, we collect the email address you give us. If you write to us through the contact form, we collect the name, email address and message you send. Nothing else is asked for.",
        "The site uses cookie-free, privacy-respecting analytics to count page views in aggregate. It sets no cookies, builds no profile of you, and does not follow you to other sites. Because no cookies are set, there is no cookie banner.",
        "Like any website, the servers that host the site process technical information such as your IP address and browser type in order to deliver pages and protect the site from abuse. We do not use it to identify you.",
      ],
    },
    {
      heading: "How we use it",
      paragraphs: [
        "Your email address is used to send you the letters you asked for. Joining is confirmed by email first (double opt-in). After you confirm, the first letter arrives that day and two more follow that week; after that, a letter or two a month.",
        "Contact-form messages are delivered to the author's mailbox and used only to reply to you.",
        "We never sell, rent or trade your details, and we do not share them with anyone except the service providers who run the site on our behalf.",
      ],
    },
    {
      heading: "Who processes it",
      paragraphs: [
        "The site is hosted by Vercel. Mailboxes are hosted by Purelymail. The letters are sent from the press's own Mautic mailing system, which delivers mail through Amazon Simple Email Service. Each processes your details only to provide its service to us.",
      ],
    },
    {
      heading: "Links to Amazon",
      paragraphs: [
        "Buy links take you to Amazon, which has its own privacy terms. The links are plain links: they are not affiliate links and carry no tracking of ours.",
      ],
    },
    {
      heading: "Age",
      paragraphs: ["The letters and the contact form are intended for adults and readers aged 16 and over. We do not knowingly collect details from anyone younger."],
    },
    {
      heading: "Leaving and your rights",
      paragraphs: [
        "Every letter carries a one-click unsubscribe link. Once you leave, you receive no further letters.",
        `You can ask what we hold about you, ask us to correct it, or ask us to delete it, by writing to ${AUTHOR_MAILBOX}.`,
      ],
    },
    {
      heading: "Changes",
      paragraphs: ["If this notice changes, the new version will be posted on this page with a new effective date."],
    },
  ],
};

export const terms: LegalDoc = {
  title: "Terms",
  intro: `These terms govern your use of emryscallowbooks.com, published by Black Barrow Press.${effective()}`,
  updated: LEGAL_UPDATED,
  sections: [
    {
      heading: "The site",
      paragraphs: [
        "The site is provided for information about the books of Emrys Callow, the Daybook, The Black Ledger and the letters. We may change, suspend or withdraw any part of it at any time.",
      ],
    },
    {
      heading: "Copyright",
      paragraphs: [
        "All text, excerpts, artwork and marks on this site are © 2026 Black Barrow Press or its licensors. You may read the site and share links to it; you may not reproduce its content beyond what the law allows without written permission.",
      ],
    },
    {
      heading: "Purchases",
      paragraphs: ["Books are sold by Amazon, not by this site. Any purchase is made on Amazon's site and governed by Amazon's own terms. Buy links are not affiliate links."],
    },
    {
      heading: "The letters",
      paragraphs: ["Joining the letters is free and you can leave at any time with one click. How we handle your address is set out in the Privacy notice."],
    },
    {
      heading: "No warranty",
      paragraphs: ["The site is provided as it is. To the extent the law allows, Black Barrow Press is not liable for any loss arising from your use of it."],
    },
    {
      heading: "Governing law",
      paragraphs: ["These terms are governed by the laws of the State of New York, and any dispute is subject to the courts of New York."],
    },
    {
      heading: "Contact",
      paragraphs: [`Questions about these terms: ${AUTHOR_MAILBOX}.`],
    },
  ],
};

export const accessibility: LegalDoc = {
  title: "Accessibility",
  intro: `Black Barrow Press wants emryscallowbooks.com to be usable by every reader.${effective()}`,
  updated: LEGAL_UPDATED,
  sections: [
    {
      heading: "The standard",
      paragraphs: [
        "The site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. We believe it partially conforms: most of the site meets the standard, and we are working on what does not.",
      ],
    },
    {
      heading: "What we do",
      paragraphs: [
        "Text meets AA contrast against its background. Every painting carries a written description. Every control can be reached and used from the keyboard, with a visible focus state. Forms work without JavaScript. Every episode of The Black Ledger carries a full transcript.",
      ],
    },
    {
      heading: "Known limits",
      paragraphs: ["Embedded audio players supplied by the podcast host may not meet every criterion; each episode's transcript carries the full content of the episode."],
    },
    {
      heading: "Tell us",
      paragraphs: [`If anything on the site is hard to use, write to ${AUTHOR_MAILBOX} and say what you were trying to do. We reply within a few days.`],
    },
  ],
};
