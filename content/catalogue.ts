/**
 * CATALOGUE DATA MODEL (MASTER handoff §5). Pages render from this.
 * Adding a book or a series is a data entry here, never a redesign.
 *
 * Copy is verbatim from the handoff (§6, §7.2–7.4, §7.12); the full
 * description and excerpt are generated from their source files
 * (content/blurb.ts, content/excerpt.ts), not retyped.
 * Inline markup in copy: *italic*, **bold** (components/Rich.tsx).
 *
 * Unannounced series and unannounced titles never appear here.
 */
import { blurb } from "./blurb";
import { excerpt } from "./excerpt";

export type Art = { slot: string; src: string | null; alt: string };

export type Series = {
  name: string;
  displayName: string;
  slug: string;
  /** Shelf promise (§7.1). */
  promise: string;
  /** Series-page promise, "expanded from the shelf copy" (§7.3). PENDING: not supplied — null falls back to `promise`. */
  promiseExpanded: string | null;
  shelfBookLine: string;
  world: { title: string; text: string; art: Art }[];
  /** Reading order — book slugs. */
  readingOrder: string[];
  art: Art;
};

export type ContentNoteGroup = { label: string; text: string };

export type Book = {
  title: string;
  displayTitle: string;
  slug: string;
  series: string; // series slug
  position: number;
  /** Announced books only. `false` = stamped IN THE KEEPING, letters capture instead of a buy route. */
  published: boolean;
  cover: Art & { width: 1600; height: 2560 };
  /** One-line hook. PENDING owner confirmation — the handoff names no hook; the Book page's italic line stands in. */
  hook: string;
  featuredHeadline: string;
  featuredBlurb: string[];
  featuredNote: string;
  description: string[];
  excerpt: string[];
  biblio: {
    format: string;
    formatLine: string;
    publisher: string;
    language: string;
    price: string;
    /** Assigned at publication (LAUNCH BLOCKER 2). Empty → "Forthcoming", never a dead button. */
    asin: string | null;
    /** Not invented: null until the publication date is set. */
    publicationDate: string | null;
  };
  contentsLine: string;
  footLine: string;
  contentNotes: ContentNoteGroup[] | null;
  contentNotesAnchor: string;
  pageArt: Art;
};

export const series: Series[] = [
  {
    name: "The Rune-Bound",
    displayName: "THE RUNE-BOUND",
    slug: "the-rune-bound",
    promise:
      "Constantinople, 988. Twelve Northmen bound by runes hunt the returning dead for an emperor who denies them. Each save costs a memory.",
    promiseExpanded: null,
    shelfBookLine: "Book 1 — *The Night Charter*.",
    world: [
      {
        title: "THE BOUND",
        text: "Twelve of them in the city, sworn by a charter no emperor admits to signing. Northmen, mostly. All of them older than they look.",
        art: { slot: "world-bound", src: null, alt: "A painted detail of a forearm cut with runes, the old scars pale against weathered skin." },
      },
      {
        title: "THE PRICE",
        text: "A rune for a life, a memory for a rune. Live long enough and the oldest Bound remember almost nothing at all. They are called the Hollow, and they still stand watch.",
        art: { slot: "world-price", src: null, alt: "A painted detail of a tally-room table by lamplight, ledgers and tally sticks laid out in the glow." },
      },
      {
        title: "THE ENEMY",
        text: "The Serpent Covenant, heirs of an older Egyptian craft, who hold that the dead should be freed, not bound. They can unmake a Bound — if they learn the name cut into his skin.",
        // Painting not yet briefed. Alt text to be written with the art.
        art: { slot: "world-enemy", src: null, alt: "" },
      },
    ],
    readingOrder: ["the-night-charter"],
    art: { slot: "series-rune-bound", src: null, alt: "A painted view of Constantinople in 988 by evening light, domes and sea walls under a heavy sky." },
  },
];

export const books: Book[] = [
  {
    title: "The Night Charter",
    displayTitle: "THE NIGHT CHARTER",
    slug: "the-night-charter",
    series: "the-rune-bound",
    position: 1,
    published: true,
    cover: { slot: "cover-the-night-charter", src: null, width: 1600, height: 2560, alt: "Cover of The Night Charter by Emrys Callow." },
    hook: "The dead were a practical problem.",
    featuredHeadline: "THE DEAD WERE A PRACTICAL PROBLEM.",
    featuredBlurb: [
      "The dead were a practical problem. Behind the Varangian Guard — the Emperor's own Norse axemen — stands a smaller, older troop that appears on no roster: the Rune-Bound. They hunt what comes back. Their protection is written into their skin in runes, and every time a rune burns to save a Bound's life, it takes a memory with it. A name. A face. A mother's voice. Now, in the winter of 988, something is building in Constantinople — and the school that keeps the Bound is keeping a secret from its own hunters.",
      "Gritty historical horror: real history, real mud under the nails, and the dead, entered in a book and priced like everything else.",
    ],
    featuredNote: "Book 1 of The Rune-Bound · Kindle",
    description: blurb,
    excerpt,
    biblio: {
      format: "Kindle edition",
      formatLine: "Kindle · Kindle Unlimited",
      publisher: "Black Barrow Press",
      language: "English",
      price: "$6.99",
      asin: null,
      publicationDate: null,
    },
    contentsLine:
      "The Night Charter contains graphic violence and the returned dead. It is a horror novel wearing history's clothes — or the other way round.",
    footLine:
      "*Book 1 of The Rune-Bound.* Book 2 is in the keeping — the Bound who survived the winter carry its debts with them.",
    // APPROVAL — Book 1 notes drafted from the final manuscript (§7.12); config.contentNotesApproved.
    contentNotes: [
      { label: "Violence & gore", text: "Graphic on-page violence throughout — combat, execution, and killing rendered in full; gore concentrated at the moments of wrongness." },
      { label: "The dead", text: "Corpses, revenants, and body horror, including a creature wearing a shed human skin." },
      { label: "Death & illness", text: "A wasting illness and death on the page; grief; the dead of the period in numbers." },
      { label: "The price", text: "Memory loss as horror — minds unmade by inches, including the emptying of the very old." },
      { label: "Faith", text: "Period religious practice, Orthodox Christian and Norse pagan, treated as its practitioners held it." },
      { label: "What you won't find", text: "Sexual content beyond implication; harm to children on the page; a cliffhanger sold as an ending — the book completes its hunt; the series continues." },
    ],
    contentNotesAnchor: "the-night-charter",
    pageArt: { slot: "book-hero-the-night-charter", src: null, alt: "A painted Constantinople by candlelight: lamplit windows and dark domes above the water." },
  },
];

// ---------- helpers ----------
export const getSeries = (slug: string) => series.find((s) => s.slug === slug);
export const getBook = (slug: string) => books.find((b) => b.slug === slug);
export const booksInSeries = (s: Series) => s.readingOrder.map(getBook).filter((b): b is Book => !!b);
/** Books index order: series order, then reading order. */
export const allBooksInOrder = () => series.flatMap(booksInSeries);
/** The featured slot rotates at each release: the newest published book. */
export const featuredBook = () => {
  const pub = books.filter((b) => b.published);
  return pub[pub.length - 1];
};
export const bookPath = (b: Book) => `/books/${b.slug}/`;
export const seriesPath = (s: Series) => `/series/${s.slug}/`;
export const amazonHref = (b: Book) => (b.biblio.asin ? `https://www.amazon.com/dp/${b.biblio.asin}` : null);
export const positionStamp = (b: Book) => {
  const s = getSeries(b.series);
  return `BOOK ${b.position} OF ${s ? s.displayName : ""}`.trim();
};
