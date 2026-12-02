/**
 * DRAFT — Privacy and Terms.
 * Scaffolded on the house pattern from the build brief: cookie-free
 * analytics; form data delivered to the press's Purelymail mailboxes;
 * New York governing law. NOT FINAL: the owner confirms the text before
 * launch (config.legalApproved). Values in [square brackets] are PENDING
 * slots — never fill them with guesses.
 */

export type LegalSection = { heading: string; paragraphs: string[] };

export const PENDING = {
  effectiveDate: "[EFFECTIVE DATE — set at launch]",
  contact: "[CONTACT MAILBOX — pending creation]",
};

export const privacy = {
  title: "Privacy",
  status: "DRAFT" as const,
  intro: `This notice explains what Black Barrow Press collects through emryscallowbooks.com and what it does with it. Effective ${PENDING.effectiveDate}.`,
  sections: [
    {
      heading: "What we collect",
      paragraphs: [
        "If you join the letters, we collect the email address you give us. That is the only personal information the site asks for.",
        "The site uses cookie-free, privacy-respecting analytics to count page views in aggregate. It sets no cookies, builds no profile of you, and does not follow you to other sites. Because no cookies are set, there is no cookie banner.",
        "Like any website, the servers that host the site process technical information such as your IP address and browser type in order to deliver pages and protect the site from abuse. We do not use it to identify you.",
      ],
    },
    {
      heading: "How we use your address",
      paragraphs: [
        "Your email address is used to send you the letters you asked for: a welcome sequence when you join, and after that a letter or two a month. Submissions from the site's form are delivered to the press's own mailboxes, hosted with Purelymail, and to the press's mailing system, which sends the letters.",
        "We never sell, rent or trade your address, and we do not share it with anyone except the service providers who host the site, deliver mail and send the letters on our behalf.",
      ],
    },
    {
      heading: "Leaving",
      paragraphs: [
        "Every letter carries a one-click unsubscribe link. Once you leave, you receive no further letters.",
        `You can ask us what we hold about you, or ask us to delete it, by writing to ${PENDING.contact}.`,
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "If this notice changes, the new version will be posted on this page with a new effective date.",
      ],
    },
  ] as LegalSection[],
};

export const terms = {
  title: "Terms",
  status: "DRAFT" as const,
  intro: `These terms govern your use of emryscallowbooks.com, published by Black Barrow Press. Effective ${PENDING.effectiveDate}.`,
  sections: [
    {
      heading: "The site",
      paragraphs: [
        "The site is provided for information about the books of Emrys Callow and the letters. We may change, suspend or withdraw any part of it at any time.",
      ],
    },
    {
      heading: "Copyright",
      paragraphs: [
        "All text, excerpts, artwork and marks on this site are © 2026 Black Barrow Press or its licensors. You may read and share links to the site; you may not reproduce its content beyond what the law allows without written permission.",
      ],
    },
    {
      heading: "Purchases",
      paragraphs: [
        "Books are sold by Amazon, not by this site. Any purchase is made on Amazon's site and governed by Amazon's own terms.",
      ],
    },
    {
      heading: "The letters",
      paragraphs: [
        "Joining the letters is free and you can leave at any time with one click. How we handle your address is set out in the Privacy notice.",
      ],
    },
    {
      heading: "No warranty",
      paragraphs: [
        "The site is provided as it is. To the extent the law allows, Black Barrow Press is not liable for any loss arising from your use of it.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of the State of New York, and any dispute is subject to the courts of New York.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [`Questions about these terms: ${PENDING.contact}.`],
    },
  ] as LegalSection[],
};
