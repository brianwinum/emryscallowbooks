/**
 * THE BLACK LEDGER — podcast (v3 handoff §4, §12).
 * Hosted on the house RSS.com pipeline. Episodes render from feed data
 * entered here. Seed episodes (titles/descriptions verbatim, §7.6) are not
 * recorded: `published: false` keeps them off the site until they land.
 * The books are never read aloud as episodes.
 */

export type Pillar = "THE HISTORY" | "THE CHARACTERS" | "THE CRAFT" | "THE HOUSE";

export type Episode = {
  number: number;
  date: string | null;
  pillar: Pillar;
  title: string;
  description: string;
  audioUrl: string | null;
  runtime: string | null;
  /** Full transcript paragraphs — every episode carries one. */
  transcript: string[] | null;
  slug: string;
  published: boolean;
};

export const show = {
  name: "The Black Ledger",
  displayName: "THE BLACK LEDGER",
  eyebrow: "THE PODCAST",
  line: "The history behind the stories — the real Guard, the real emperors, and the period's real dead — taken up entry by entry.",
  announced: "Episodes begin at launch. Join the letters to hear when the first is live.",
  /** "announced" until the first episode is live; then "live". */
  state: "announced" as "announced" | "live",
  /** Listen-on row (live state only): Apple Podcasts · Spotify · Amazon Music · RSS — added when the links are real. */
  platforms: [] as { label: string; href: string }[],
  /** Show art: painted, 3000×3000 (owner-supplied 2026-12-05). Shown in the live state and as the podcast share image. */
  art: { slot: "show-art", src: "/art/show-black-ledger.jpg" as string | null, alt: "Show art for The Black Ledger: an open ledger by lamplight, the title in gold above and Emrys Callow beneath." },
};

export const episodes: Episode[] = [
  { number: 1, date: null, pillar: "THE HISTORY", title: "The Emperor's Northmen", description: "The real Varangian Guard: foreigners trusted with an emperor's life, and what it cost them.", audioUrl: null, runtime: null, transcript: null, slug: "the-emperors-northmen", published: false },
  { number: 2, date: null, pillar: "THE HISTORY", title: "The Emperor Who Counted Everything", description: "Basil II, the most frightening bookkeeper ever to wear a crown.", audioUrl: null, runtime: null, transcript: null, slug: "the-emperor-who-counted-everything", published: false },
  { number: 3, date: null, pillar: "THE HISTORY", title: "The Dead Were a Practical Problem", description: "Revenants in the period record: the accounts, the staking, the church courts — the real dead-management the binding grew out of.", audioUrl: null, runtime: null, transcript: null, slug: "the-dead-were-a-practical-problem", published: false },
  { number: 4, date: null, pillar: "THE CHARACTERS", title: "Building the Bound", description: "The memory-price system, and a first meeting with Brandr: who he is, what the runes took, what he's still counting.", audioUrl: null, runtime: null, transcript: null, slug: "building-the-bound", published: false },
];

export const publishedEpisodes = () => episodes.filter((e) => e.published).sort((a, b) => b.number - a.number);
export const getEpisode = (slug: string) => episodes.find((e) => e.slug === slug && e.published);
export const episodePath = (e: Episode) => `/podcast/${e.slug}/`;
