/**
 * Page copy — verbatim from the v3 handoff (SITE-BUILD-HANDOFF-v3, 2026-12-05).
 * Do not edit wording without the owner's say-so; flag instead.
 * Inline markup: *italic*, **bold**.
 *
 * DESIGN LABELS — eyebrows, button and link labels the v3 mockups added that
 * the handoff does not specify (README "Labels added by design"). Kept as
 * drawn; owner to confirm. They are marked `// design label` below.
 *
 * NOT SPECCED — pending/error strings and similar; owner to replace or approve.
 */

export const BUILD_DATE = "2026-12-05";

export const seo = {
  homeTitle: "Emrys Callow — Historical Fiction & Horror · Black Barrow Press",
  homeDescription:
    "Constantinople, 988. Behind the Varangian Guard stands the Rune-Bound, whose runes keep them alive — and every save costs a memory. The Night Charter, Book 1 of The Rune-Bound by Emrys Callow: gritty historical horror.",
};

export const bio = "Emrys Callow writes historical fiction about the centuries when the dead were a practical problem.";

/** §5.2 — the one letters component. */
export const letters = {
  eyebrow: "THE LETTERS", // design label
  headline: "Letters from the counting house.",
  cadence:
    "Join and the first letter lands today, with two more to follow this week as the Bound are introduced — after that, a letter or two a month, no more. No noise, and you can leave with one click, the way you'd leave any room.",
  compactCadence: "then a letter or two a month",
  placeholder: "you@example.com",
  submit: "JOIN THE LETTERS",
  smallPrint: "We keep your address the way the Bound keep names — written down once, never sold, never spoken aloud.",
  privacyLink: "Privacy",
  success: "The first letter is on its way. Mind the dead.",
  taleLink: "About the tale →", // design label
  unspecced: {
    submitting: "Sending…",
    invalid: "That address will not take. Check it and try again.",
    error: "The letter could not be sent just now. Please try again in a moment.",
  },
};

export const nav = {
  books: "BOOKS",
  allBooks: "All Books",
  blog: "BLOG",
  podcast: "PODCAST",
  about: "ABOUT",
  letters: "LETTERS",
  menu: "MENU", // design label
  close: "CLOSE", // design label
};

export const footer = {
  more: "More about Emrys →",
  published: "Published by Black Barrow Press ↗",
  columns: { books: "THE BOOKS", house: "THE HOUSE", engines: "THE ENGINES" },
  booksInOrder: "Books in Order",
  contentNotes: "Content Notes",
  about: "About",
  contact: "Contact",
  editorial: "Editorial Policy",
  rights: "Rights ↗",
  daybook: "The Daybook",
  ledger: "The Black Ledger",
  letters: "Letters",
  socialPending: "profiles coming soon", // design label
  copyright: "© 2026 Black Barrow Press",
  strip: "Published by Black Barrow Press",
};

export const home = {
  hero: {
    eyebrow: "HISTORICAL FICTION · HORROR",
    name: ["EMRYS", "CALLOW"],
    descriptor: "Gritty historical fiction, with horror under the floorboards.",
    primaryCta: "THE LATEST BOOK",
    secondaryCta: "GET THE LETTERS",
    art: {
      slot: "hero-barrow-door",
      src: "/art/hero-barrow-door.png" as string | null,
      alt: "A painted barrow at dusk: a stone doorway set into a grassy mound, a raven on the lintel, cold light inside the open door, standing stones and a misty valley under a red sunset.",
    },
  },
  latest: { eyebrow: "THE LATEST BOOK", cta: "READ THE NIGHT CHARTER" },
  shelf: { eyebrow: "THE SHELF", headline: "The series", link: "BOOKS IN ORDER →", enter: "ENTER THE SERIES →", latest: "LATEST" },
  daybook: { eyebrow: "THE DAYBOOK", headline: "From the Daybook", link: "ALL ENTRIES →", updated: "Updated" },
  podcast: { eyebrow: "THE PODCAST", allEpisodes: "ALL EPISODES →", listenOn: "LISTEN ON" },
  about: { eyebrow: "THE AUTHOR", headline: "About the author", link: "MORE ABOUT EMRYS →" }, // eyebrow: design label
  updated: BUILD_DATE,
};

export const booksIndex = {
  eyebrow: "THE BOOKS", // design label
  headline: "All books, in the order the house keeps them.",
  formatLine: "Kindle · Kindle Unlimited",
  seriesLink: "THE SERIES →", // design label
  aboutBook: "ABOUT THE BOOK →",
  keepingStamp: "IN THE KEEPING",
  joinLetters: "JOIN THE LETTERS",
  title: "Books in Order",
  updated: BUILD_DATE,
};

export const seriesPage = {
  eyebrow: "THE SERIES", // design label
  orderEyebrow: "READING ORDER", // design label
  latestStamp: "BOOK 1 · THE LATEST", // design label
  aboutBook: "ABOUT THE BOOK", // design label
  worldEyebrow: "THE WORLD", // design label
  updated: BUILD_DATE,
};

export const bookPage = {
  buyCta: "BUY ON KINDLE",
  forthcoming: "FORTHCOMING",
  excerptEyebrow: "THE EXCERPT", // design label
  excerptHeading: "Chapter One", // design label
  excerptCta: "Continue on Amazon",
  contentsEyebrow: "CONTENTS", // design label
  biblio: { format: "FORMAT", publisher: "PUBLISHER", language: "LANGUAGE", price: "PRICE" },
  updated: BUILD_DATE,
};

export const daybookIndex = {
  eyebrow: "THE DAYBOOK",
  headline: "Notes from the counting house.",
  standfirst:
    "Entries on the history behind the books, how the books are built, and — sparingly — the house's news. An entry or two a month. They arrive first by letter.",
  all: "ALL",
  entryLabel: "ENTRY", // design label
  updated: "Updated",
  emptyStamp: "Nothing entered under this stamp yet.", // design label
  footHeadline: "Liked this? The letters go deeper.",
  footLine: "Daybook entries, release news, and the free tale — first.",
  postClose: "Entries like this arrive first by letter.",
  back: "← THE DAYBOOK", // design label
  updatedStamp: BUILD_DATE,
};

export const podcastPage = { back: "← THE BLACK LEDGER", episodes: "EPISODES", transcript: "TRANSCRIPT", play: "PLAY", episodeLabel: "EPISODE", updated: BUILD_DATE }; // design labels

export const about = {
  eyebrow: "ABOUT", // design label
  authorHeading: "The author", // design label
  bio: "Emrys Callow writes historical fiction about the centuries when the dead were a practical problem. The Rune-Bound novels are published by Black Barrow Press.",
  research: {
    eyebrow: "THE RESEARCH", // design label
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
  writeLink: "WRITE TO THE HOUSE",
  updated: BUILD_DATE,
};

export const lettersPage = {
  eyebrow: "LETTERS FROM BLACK BARROW",
  headline: "Letters from the counting house.",
  carryEyebrow: "WHAT THE LETTERS CARRY", // design label
  carryTale: "the free tale on joining",
  carry: [
    "release news and reading orders before they hit the site",
    "Daybook entries and Black Ledger episodes as they land",
    "a letter or two a month",
  ],
  pastEyebrow: "PAST LETTERS", // design label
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
  labels: { name: "NAME", email: "EMAIL", message: "MESSAGE", submit: "SEND" }, // design labels
  unspecced: {
    submitting: "Sending…",
    invalid: "Please fill in your name, a working email address, and a message.",
    error: "The message could not be sent just now. Please try again in a moment.",
  },
  updated: BUILD_DATE,
};

export const contentNotesPage = {
  eyebrow: "CONTENT NOTES", // design label
  headline: "Every book, always.",
  standfirst:
    "Notes for every Emrys Callow book, written from the final manuscript — not the blurb — so you can decide before you start. Horror is the bargain of these books; the notes say plainly what kind.",
  aboutBook: "ABOUT THE BOOK →",
  futureEyebrow: "FUTURE BOOKS", // design label
  futureLine: "Notes publish on release day, written from the final manuscript.",
  questionsBefore: "Questions about a note? ",
  title: "Content Notes for Every Book",
  updated: BUILD_DATE,
};

export const editorial = {
  eyebrow: "EDITORIAL POLICY", // design label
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
  logEyebrow: "THE LOG", // design label
  correctionsHeading: "Corrections log.",
  correctionsIntro:
    "Corrections to published books, their content notes, and factual information on this site and in the Daybook, recorded as they happen, newest first. Routine updates are not corrections and are not logged.",
  correctionsEmpty: "— No corrections yet. Entries appear here as they happen.",
  tableDate: "DATE", // design label
  tableWhat: "WHAT CHANGED", // design label
  /** Corrections, newest first: { date, text }. */
  corrections: [] as { date: string; text: string }[],
  closingBefore: "Spotted something? ",
  closingAfter: " — corrections are logged here within a week.",
  updated: BUILD_DATE,
};

export const freeTale = {
  eyebrow: "THE FREE TALE", // design label
  taleEyebrow: "THE TALE", // design label
  insideEyebrow: "WHAT'S INSIDE",
  inside: ["A complete story, set apart from the novels", "Exclusive to the letters, not sold anywhere"],
  nextEyebrow: "WHAT HAPPENS NEXT",
  steps: [
    { title: "Confirm your email", text: "one click in the message we send you; nothing arrives until you do." },
    { title: "The tale arrives", text: "in formats for Kindle and every major reading app." },
    { title: "Then the letters", text: "" /* the canonical cadence sentence */ },
  ],
  privacy: "Your address goes on Emrys Callow's list only — never sold, never shared. Unsubscribe with one tap, any time.",
  crossEyebrow: "THE LATEST BOOK",
  title: "A Free Rune-Bound Tale",
};

export const legalPage = { eyebrow: "THE HOUSE RULES" }; // design label

export const notFound = {
  eyebrow: "404", // design label
  headline: "This path isn't kept.",
  line: "The house keeps many doors, but not this one.",
  homeLink: "HOME", // design label
  booksLink: "ALL BOOKS", // design label
};

/** Stamped dates render as e.g. "December 5, 2026" (calendar date, no time-zone drift). */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}
