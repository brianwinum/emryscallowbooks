/**
 * Home page copy — verbatim from site-specs-emryscallowbooks-2026-12-02.md §3.
 * Inline markup: *italic*, **bold** (rendered by components/Rich.tsx).
 * Do not edit wording here without the owner's say-so; flag instead.
 */

export const hero = {
  eyebrow: "HISTORICAL FICTION · HORROR",
  name: "EMRYS CALLOW",
  // tagline: see content/config.ts (PENDING)
  subline: "Gritty historical fiction, with horror under the floorboards.",
  primaryCta: "The latest book",
  secondaryCta: "Get the letters",
  art: {
    slot: "home-hero",
    // Final painting: series-neutral barrow door in a hillside at dusk (commission).
    src: null as string | null,
    alt: "A painted barrow door set into a dark hillside at dusk, the last light low behind the mound.",
  },
};

/**
 * Featured-book slot. A slot, not a structure: rotate by replacing this entry
 * at each new release. At launch it holds The Night Charter.
 */
export const featuredBook = {
  eyebrow: "THE LATEST BOOK",
  heading: "The dead were a practical problem.",
  paragraphs: [
    "Behind the Varangian Guard — the Emperor's own Norse axemen — stands a smaller, older troop that appears on no roster: the Rune-Bound. They hunt what comes back. Their protection is written into their skin in runes, and every time a rune burns to save a Bound's life, it takes a memory with it. A name. A face. A mother's voice.",
    "This winter, something in the city has learned how the binding works — and a court physician is giving the Bound back the very memories they paid away, asking nothing in return.",
  ],
  cta: "Read *The Night Charter*",
  href: "/the-night-charter",
  note: "Book 1 of The Rune-Bound · Kindle",
};

/**
 * Series shelf. A panel is added only when its series is near launch and has
 * cover art. Launch ships exactly one panel.
 */
export const seriesShelf = [
  {
    id: "rune-bound",
    title: "THE RUNE-BOUND",
    description:
      "Constantinople, 988. Twelve Northmen bound by runes hunt the returning dead for an emperor who denies them. Each save costs a memory.",
    bookLine: "Book 1 — *The Night Charter*.",
    cta: "Enter the series",
    href: "/the-night-charter",
    art: {
      slot: "series-rune-bound",
      // Final painting: Constantinople, 988 (series art).
      src: null as string | null,
      alt: "A painted view of Constantinople in 988 by evening light, domes and sea walls under a heavy sky.",
    },
  },
];

export const aboutTeaser = {
  text: "Emrys Callow writes historical fiction about the centuries when the dead were a practical problem.",
  cta: "More about the author",
};
