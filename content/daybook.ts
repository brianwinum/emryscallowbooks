/**
 * THE DAYBOOK — journal entries (v3 handoff §4, §11).
 * Number, stamp, title, standfirst verbatim from §11.1. Reading times come
 * from the mockup brief (placeholders until each entry's final length).
 * Dates are null until each entry publishes — never invented.
 *
 * status: "approved" lists publicly; "draft" (approval pending) is loaded but
 * unpublished: never listed, and on pre-launch builds only reachable at its
 * unlisted URL for review; "pending" has no text yet. Nothing renders a DRAFT
 * stamp publicly (fix package 2026-12-05, F1/F3). Dates: null renders no date
 * line (never a literal placeholder); set each date when the entry publishes.
 */
import { entryNorthmen, entryBasil, entryRunes } from "./entries";

export type DaybookStamp = "the-history" | "the-craft" | "the-house";

export const stamps: Record<DaybookStamp, { label: string }> = {
  "the-history": { label: "THE HISTORY" },
  // Spoiler-fenced by rule: a Craft entry never gives away a book's turns.
  "the-craft": { label: "THE CRAFT" },
  "the-house": { label: "THE HOUSE" },
};

export type DaybookEntry = {
  number: number;
  slug: string;
  date: string | null;
  updated: string | null;
  stamp: DaybookStamp;
  title: string;
  standfirst: string;
  readingTime: string;
  /** Paragraphs; a paragraph starting with "> " renders as a pull-quote. */
  body: string[] | null;
  status: "approved" | "draft" | "pending";
};

export const daybook: DaybookEntry[] = [
  {
    number: 1,
    slug: "the-emperors-northmen",
    date: null,
    updated: null,
    stamp: "the-history",
    title: "The Emperor's Northmen",
    standfirst:
      "Who the Varangian Guard were, why an emperor trusted foreigners with his life, and what three centuries of that trust did to the men who held it.",
    readingTime: "5 min read",
    body: entryNorthmen,
    status: "approved",
  },
  {
    number: 2,
    slug: "basil-the-accountant",
    date: "2026-12-05",
    updated: null,
    stamp: "the-history",
    title: "Basil the Accountant",
    standfirst:
      "Basil II kept the empire the way the Bound keep their book: everything entered, everything priced, nothing forgiven. On the most frightening bookkeeper ever to wear a crown.",
    readingTime: "4 min read",
    body: entryBasil,
    status: "approved",
  },
  {
    number: 3,
    slug: "why-the-runes-cost-memories",
    date: "2026-12-05",
    updated: null,
    stamp: "the-craft",
    title: "Why the Runes Cost Memories",
    standfirst: "The binding needed a price a long-lived man would actually feel. On building a magic system out of bookkeeping.",
    readingTime: "4 min read",
    body: entryRunes,
    status: "approved",
  },
];

/** Only approved entries list anywhere (archive, home, sitemap). */
import { SHOW_DRAFT_MARKERS } from "./config";
export const visibleEntries = () => daybook.filter((e) => e.status === "approved");
export const entriesNewestFirst = () => [...visibleEntries()].sort((a, b) => b.number - a.number);
export const hasPage = (e: DaybookEntry) => !!e.body && (e.status === "approved" || (e.status === "draft" && SHOW_DRAFT_MARKERS));
export const isListed = (e: DaybookEntry) => !!e.body && e.status === "approved";
export const getEntry = (slug: string) => daybook.find((e) => e.slug === slug && hasPage(e));
export const entryPath = (e: DaybookEntry) => `/blog/${e.slug}/`;
export const numberStamp = (n: number) => `Nº ${n}`;
