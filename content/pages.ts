/**
 * Page copy — verbatim from the MASTER handoff §3 and §7.
 * Do not edit wording without the owner's say-so; flag instead.
 * Inline markup: *italic*, **bold**.
 *
 * "updated" dates are each page's stamped Last-updated date (§3.5).
 */

export const BUILD_DATE = "2026-12-03";

export const letters = {
  heading: "Letters from Black Barrow",
  cadence:
    "Join and the first letter lands today, with two more to follow this week as the Bound are introduced — after that, a letter or two a month, no more. No noise, and you can leave with one click, the way you'd leave any room.",
  placeholder: "Your email address",
  submit: "Join the letters",
  smallPrint: "We keep your address the way the Bound keep names — written down once, never sold, never spoken aloud.",
  privacyLink: "Privacy",
  success: "The first letter is on its way. *Mind the dead.*",
  /** NOT SPECCED — pending/error strings; owner to replace or approve. */
  unspecced: {
    submitting: "Sending…",
    invalid: "That address will not take. Check it and try again.",
    error: "The letter could not be sent just now. Please try again in a moment.",
  },
};

export const home = {
  hero: {
    eyebrow: "HISTORICAL FICTION · HORROR",
    name: "EMRYS CALLOW",
    descriptor: "Gritty historical fiction, with horror under the floorboards.",
    primaryCta: "The latest book",
    secondaryCta: "Get the letters",
    art: {
      slot: "home-hero",
      src: null as string | null,
      alt: "A painted barrow door set into a dark hillside at dusk, the last light low behind the mound.",
    },
  },
  featuredEyebrow: "THE LATEST BOOK",
  featuredCta: "Read *The Night Charter*",
  seriesLabel: "THE SERIES",
  seriesCta: "Enter the series",
  aboutTeaser: "Emrys Callow writes historical fiction about the centuries when the dead were a practical problem.",
  aboutCta: "More about the author",
  updated: BUILD_DATE,
};

export const booksIndex = {
  title: "Books",
  eyebrow: "THE BOOKS",
  line: "All books, in the order the house keeps them.",
  keepingStamp: "IN THE KEEPING",
  forthcoming: "Forthcoming",
  updated: BUILD_DATE,
};

export const bookPage = {
  buyCta: "Buy on Kindle",
  excerptEyebrow: "AN EXCERPT",
  excerptHeading: "Chapter One",
  excerptCta: "Continue on Amazon",
  forthcoming: "Forthcoming",
  worldLabel: "THE WORLD",
  updated: BUILD_DATE,
};

export const seriesPage = {
  booksLabel: "THE BOOKS, IN ORDER",
  worldLabel: "THE WORLD",
  updated: BUILD_DATE,
};

export const daybookIndex = {
  eyebrow: "THE DAYBOOK",
  headline: "Notes from the counting house.",
  line: "Entries on the history behind the books, how the books are built, and — sparingly — the house's news. An entry or two a month. They arrive first by letter.",
  postClose: "Entries like this arrive first by letter.",
  updated: BUILD_DATE,
};

export const podcastPage = { updated: BUILD_DATE };

export const about = {
  label: "ABOUT",
  authorHeading: "The author",
  bio: "Emrys Callow writes historical fiction about the centuries when the dead were a practical problem. The Rune-Bound novels are published by Black Barrow Press.",
  research: {
    status: "PROPOSED" as const,
    heading: "On the research",
    paragraphs: [
      "The Varangian Guard were real: Norse and later English axemen who served the Byzantine emperors as their personal guard for three centuries, far from home, in the richest city in the world. Basil II, on the throne through the years of *The Night Charter*, was real too — a soldier-emperor who spent his reign at war, died undefeated, and left a full treasury his successors spent in a generation.",
      "The Rune-Bound are not real. No charter bound them, no emperor signed for them, and no rune has ever cost a man his mother's face. But the binding is built the way the period built things: out of oaths and inventories, guild rules and church courts, prices agreed in advance and entered in a book. The horror in these novels is invented. The world it moves through is not — or is as close to not as a thousand years allows.",
      "That is the bargain of the series: real history, and the dead walking in it as if they had paperwork.",
    ],
  },
  closingBefore: "The Rune-Bound is published by Black Barrow Press — ",
  closingLink: "blackbarrowpress.com ↗",
  closingAfter: ".",
  updated: BUILD_DATE,
};

export const lettersPage = {
  eyebrow: "LETTERS FROM BLACK BARROW",
  headline: "Letters from the counting house.",
  carryHeading: "What the letters carry",
  carry: [
    "the free tale on joining (once it exists)",
    "release news and reading orders before they hit the site",
    "Daybook entries and Black Ledger episodes as they land",
    "a letter or two a month",
  ],
  pastHeading: "Past letters",
  pastEmpty: "The first letter goes out at launch. Join now and it comes to you.",
  updated: BUILD_DATE,
};

export const contact = {
  eyebrow: "CONTACT",
  headline: "Write to the house.",
  line: "Questions about the books, the reading order, or a note that needs fixing — write. Pen-name mailbox, real replies.",
  fieldsNote: "Name, email, and message only. Nothing else is collected.",
  directBefore: "Or write directly: ",
  replies: "Replies within a few days — faster if it's about a correction.",
  routingHeading: "Rights, press & the imprint",
  routingText: "for rights, media, and publishing questions, the Press keeps its own door: ",
  routingLink: "Black Barrow Press ↗",
  success: "Entered. The house replies within a few days.",
  /** NOT SPECCED — field labels, submit label and error strings; owner to replace or approve. */
  unspecced: {
    name: "Name",
    email: "Email",
    message: "Message",
    submit: "Send",
    submitting: "Sending…",
    invalid: "Please fill in your name, a working email address, and a message.",
    error: "The message could not be sent just now. Please try again in a moment.",
  },
  updated: BUILD_DATE,
};

export const editorial = {
  status: "APPROVAL" as const,
  headline: "How the work is made.",
  standfirst: "What goes into an Emrys Callow book and into this site, stated plainly — including where AI assists and where it doesn't.",
  sections: [
    {
      heading: "How the books are made.",
      text: "Every Emrys Callow book is written and edited under human editorial direction. AI tools assist with drafting, research, and continuity; a human editor decides what the book says, cuts what doesn't belong, and signs off on the final manuscript. This matches the AI-assistance disclosure made at upload.",
    },
    {
      heading: "How the history is handled.",
      text: "The documented record is the floor these books stand on, and it is never knowingly falsified. Where the record is genuinely uncertain, the books build in the open ground and the Daybook says what is known and what is invented. The supernatural is the invention. The history is not.",
    },
    {
      heading: "How content notes are written.",
      text: "From each final manuscript, not from the blurb — what is on the page, without spoiling how the story resolves.",
    },
    {
      heading: "What you will never see here.",
      text: "No fabricated reviews or ratings. No invented credentials or personal history for the pen name. No stock 'author lifestyle' photography — the seal is the only face this site has. No claims like 'bestseller' until they are true and sourced.",
    },
  ],
  correctionsHeading: "Corrections log.",
  correctionsIntro:
    "Corrections to published books, their content notes, and factual information on this site and in the Daybook, recorded as they happen, newest first. Routine updates are not corrections and are not logged.",
  correctionsEmpty: "— No corrections yet. Entries appear here as they happen.",
  /** Corrections, newest first: { date, text }. */
  corrections: [] as { date: string; text: string }[],
  closingBefore: "Spotted something? ",
  closingAfter: " — corrections are logged here within a week.",
  updated: BUILD_DATE,
};

export const contentNotesPage = {
  status: "APPROVAL" as const,
  headline: "Every book, always.",
  standfirst:
    "Notes for every Emrys Callow book, written from the final manuscript — not the blurb — so you can decide before you start. Horror is the bargain of these books; the notes say plainly what kind.",
  futureLine: "Notes publish on release day, written from the final manuscript.",
  updated: BUILD_DATE,
};

export const notFound = {
  headline: "This path isn't kept.",
  line: "The house keeps many doors, but not this one.",
  /** NOT SPECCED — link labels; owner to replace or approve. */
  homeLink: "Home",
  bookLink: "The Night Charter",
};

export const footer = {
  published: "Published by Black Barrow Press ↗",
  columns: {
    books: "THE BOOKS",
    house: "THE HOUSE",
    engines: "THE ENGINES",
  },
  copyright: "© 2026 Black Barrow Press",
};

/** §9 — Home title and meta description, verbatim. */
export const seo = {
  homeTitle: "Emrys Callow — Historical Fiction & Horror · Black Barrow Press",
  homeDescription:
    "Constantinople, 988. Behind the Varangian Guard stands the Rune-Bound, whose runes keep them alive — and every save costs a memory. The Night Charter, Book 1 of The Rune-Bound by Emrys Callow: gritty historical horror.",
};

/** Stamped dates render as e.g. "December 3, 2026" (no time zone drift: parsed as a calendar date). */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}
