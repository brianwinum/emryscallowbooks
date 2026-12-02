/**
 * The Book page — The Night Charter.
 * Copy verbatim from site-specs §3 "THE BOOK"; page labels (eyebrow, buy,
 * excerpt labels) from the approved mockup. Blurb: content/blurb.ts (KDP,
 * verbatim). Excerpt: content/excerpt.ts (FINAL manuscript, verbatim).
 * Inline markup: *italic*, **bold**.
 */

export const book = {
  slug: "the-night-charter",
  title: "The Night Charter",
  displayTitle: "THE NIGHT CHARTER",
  eyebrow: "BOOK 1 OF THE RUNE-BOUND",
  tagline: "The dead were a practical problem.",
  buyCta: "Buy on Kindle",
  series: "The Rune-Bound",
  seriesPosition: 1,
  format: "Kindle",
  publisher: "Black Barrow Press",
  author: "Emrys Callow",
  cover: {
    slot: "cover-the-night-charter",
    // Final cover art: exact 1600×2560, verified by the owner before use.
    src: null as string | null,
    width: 1600,
    height: 2560,
    alt: "Cover of The Night Charter by Emrys Callow.",
  },
  pageArt: {
    slot: "book-hero-constantinople",
    // Final painting: Constantinople by candlelight (page art).
    src: null as string | null,
    alt: "A painted Constantinople by candlelight: lamplit windows and dark domes above the water.",
  },
  excerptEyebrow: "AN EXCERPT",
  excerptHeading: "Chapter One",
  excerptCta: "Continue on Amazon",
  worldLabel: "THE WORLD",
  world: [
    {
      heading: "THE BOUND",
      text: "Twelve of them in the city, sworn by a charter no emperor admits to signing. Northmen, mostly. All of them older than they look.",
      art: {
        slot: "world-bound",
        // Final painting: a rune-cut forearm.
        src: null as string | null,
        alt: "A painted detail of a forearm cut with runes, the old scars pale against weathered skin.",
      },
    },
    {
      heading: "THE PRICE",
      text: "A rune for a life, a memory for a rune. Live long enough and the oldest Bound remember almost nothing at all. They are called the Hollow, and they still stand watch.",
      art: {
        slot: "world-price",
        // Final painting: a tally-room table by lamplight.
        src: null as string | null,
        alt: "A painted detail of a tally-room table by lamplight, ledgers and tally sticks laid out in the glow.",
      },
    },
    {
      heading: "THE ENEMY",
      text: "The Serpent Covenant, heirs of an older Egyptian craft, who hold that the dead should be freed, not bound. They can unmake a Bound — if they learn the name cut into his skin.",
      art: {
        slot: "world-enemy",
        // Painting not yet briefed (mockup: "to be briefed"). Alt text to be written with the art.
        src: null as string | null,
        alt: "",
      },
    },
  ],
  // Rendered wholly in italic (spec §3, mockup).
  contentNote:
    "The Night Charter contains graphic violence and the returned dead. It is a horror novel wearing history's clothes — or the other way round.",
  seriesLine:
    "*Book 1 of The Rune-Bound.* Book 2 is in the keeping — the Bound who survived the winter carry its debts with them.",
};

/** Meta description — spec §5 (used for Home and the Book page). */
export const metaDescription =
  "Constantinople, 988. Behind the Varangian Guard stands the Rune-Bound, whose runes keep them alive — and every save costs a memory. The Night Charter, Book 1 of The Rune-Bound by Emrys Callow: gritty historical horror.";
