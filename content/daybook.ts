/**
 * THE DAYBOOK — journal entries (MASTER handoff §5, §7.5).
 * Seed entries: number, stamp, title and standfirst verbatim from §7.5.
 * PENDING: entry dates are set when each entry publishes (not invented);
 * bodies are content tasks — Nº 1's opening was "supplied in the design
 * record" but is not in the package. `body: null` renders the template head
 * and standfirst only, with a pre-launch marker.
 */

export type DaybookStamp = "the-history" | "the-craft" | "the-house";

export const stamps: Record<DaybookStamp, { label: string; note?: string }> = {
  "the-history": { label: "THE HISTORY" },
  // Spoiler-fenced by rule: a Craft entry never gives away a book's turns.
  "the-craft": { label: "THE CRAFT" },
  "the-house": { label: "THE HOUSE" },
};

export type DaybookEntry = {
  number: number;
  /** ISO date; null until published (never invented). */
  date: string | null;
  stamp: DaybookStamp;
  title: string;
  standfirst: string;
  /** Paragraphs; a paragraph starting with "> " renders as a pull-quote ledger excerpt. */
  body: string[] | null;
  slug: string;
  updated: string | null;
};

export const daybook: DaybookEntry[] = [
  {
    number: 1,
    date: null,
    stamp: "the-history",
    title: "The Emperor's Northmen",
    standfirst:
      "Who the Varangian Guard were, why an emperor trusted foreigners with his life, and what three centuries of that trust did to the men who held it.",
    body: null,
    slug: "the-emperors-northmen",
    updated: null,
  },
  {
    number: 2,
    date: null,
    stamp: "the-history",
    title: "Basil the Accountant",
    standfirst:
      "Basil II kept the empire the way the Bound keep their book: everything entered, everything priced, nothing forgiven. On the most frightening bookkeeper ever to wear a crown.",
    body: null,
    slug: "basil-the-accountant",
    updated: null,
  },
  {
    number: 3,
    date: null,
    stamp: "the-craft",
    title: "Why the Runes Cost Memories",
    standfirst: "The binding needed a price a long-lived man would actually feel. On building a magic system out of bookkeeping.",
    body: null,
    slug: "why-the-runes-cost-memories",
    updated: null,
  },
];

export const entriesNewestFirst = () => [...daybook].sort((a, b) => b.number - a.number);
export const getEntry = (slug: string) => daybook.find((e) => e.slug === slug);
export const entryPath = (e: DaybookEntry) => `/blog/${e.slug}/`;
export const numberStamp = (n: number) => `Nº ${n}`;
