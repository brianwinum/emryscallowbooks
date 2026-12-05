/**
 * CATALOGUE DATA MODEL (v3 handoff §4). Pages render from this.
 * Adding a book or a series is a data entry here, never a redesign.
 *
 * Copy is verbatim from the handoff (§6–9, §16); the full
 * description and excerpt are generated from their source files
 * (content/blurb.ts, content/excerpt.ts), not retyped.
 * Inline markup in copy: *italic*, **bold** (components/Rich.tsx).
 *
 * Unannounced series and unannounced titles never appear here — not even as
 * records with `announced: false`. Add a series only at its announcement.
 */
import { blurb } from "./blurb";
import { excerpt } from "./excerpt";

export type Art = { slot: string; src: string | null; alt: string };

export type Series = {
  name: string;
  displayName: string;
  slug: string;
  /** Announcement order drives the dropdown, shelf and Books index. */
  announced: boolean;
  /** One-line promise (shelf, series head). */
  promise: string;
  /** Series-page reading-order line (§8). */
  readingOrderLine: string;
  world: { title: string; text: string }[];
  /** Reading order — book slugs. */
  readingOrder: string[];
  /**
   * Positions announced as "in the keeping" with no title yet (never a title
   * before its announcement). `line` is optional italic copy under the stamp.
   */
  keeping: { position: number; line?: string }[];
  /** `srcSmall`: optional close crop used below 60px. */
  mark: Art & { srcSmall?: string | null };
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
  /** One-line hook — the Book page's italic line (§9), also used on the Books index (§7). */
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
};

export const series: Series[] = [
  {
    name: "The Rune-Bound",
    displayName: "THE RUNE-BOUND",
    slug: "the-rune-bound",
    announced: true,
    promise:
      "Constantinople, 988. Twelve Northmen bound by runes hunt the returning dead for an emperor who denies them. Each save costs a memory.",
    readingOrderLine: "One city, one winter, one hunt — the books build on each other. Start with Book 1.",
    world: [
      {
        title: "THE BOUND",
        text: "Twelve of them in the city, sworn by a charter no emperor admits to signing. Northmen, mostly. All of them older than they look.",
      },
      {
        title: "THE PRICE",
        text: "A rune for a life, a memory for a rune. Live long enough and the oldest Bound remember almost nothing at all. They are called the Hollow, and they still stand watch.",
      },
      {
        title: "THE ENEMY",
        text: "The Serpent Covenant, heirs of an older Egyptian craft, who hold that the dead should be freed, not bound. They can unmake a Bound — if they learn the name cut into his skin.",
      },
    ],
    readingOrder: ["the-night-charter"],
    // Book 2 is "in the keeping" (Book page foot line, §9). Line from the mockup brief — owner to confirm.
    keeping: [{ position: 2, line: "The Bound who survived the winter carry its debts with them." }],
    mark: { slot: "mark-rune-bound", src: "/art/mark-rune-bound.jpg", srcSmall: "/art/mark-rune-bound-small.jpg", alt: "The Rune-Bound mark: a bronze signet ring with a knot on its face." },
    art: { slot: "series-art-rune-bound", src: "/art/series-art-rune-bound.jpg", alt: "A painting of Constantinople by moonlight: six cloaked Northmen with shields and spears cross a rooftop above the lamplit city, the harbour and a great domed church beyond." },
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
    cover: { slot: "cover-the-night-charter", src: "/covers/the-night-charter.jpg", width: 1600, height: 2560, alt: "Cover of The Night Charter by Emrys Callow." },
    hook: "The dead were a practical problem.",
    featuredHeadline: "THE DEAD WERE A PRACTICAL PROBLEM.",
    featuredBlurb: [
      "The dead were a practical problem. Behind the Varangian Guard — the Emperor's own Norse axemen — stands a smaller, older troop that appears on no roster: the Rune-Bound. They hunt what comes back. Their protection is written into their skin in runes, and every time a rune burns to save a Bound's life, it takes a memory with it. A name. A face. A mother's voice. Now, in the winter of 988, something is building in Constantinople — and the school that keeps the Bound is keeping a secret from its own hunters.",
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
    // APPROVAL — Book 1 notes drafted from the final manuscript (§16); config.contentNotesApproved.
    contentNotes: [
      { label: "Violence & gore", text: "Graphic on-page violence throughout — combat, execution, and killing rendered in full; gore concentrated at the moments of wrongness." },
      { label: "The dead", text: "Corpses, revenants, and body horror, including a creature wearing a shed human skin." },
      { label: "Death & illness", text: "A wasting illness and death on the page; grief; the dead of the period in numbers." },
      { label: "The price", text: "Memory loss as horror — minds unmade by inches, including the emptying of the very old." },
      { label: "Faith", text: "Period religious practice, Orthodox Christian and Norse pagan, treated as its practitioners held it." },
      { label: "What you won't find", text: "Sexual content beyond implication; harm to children on the page; a cliffhanger sold as an ending — the book completes its hunt; the series continues." },
    ],
    contentNotesAnchor: "the-night-charter",
  },
];

// ---------- helpers ----------
export const getSeries = (slug: string) => series.find((s) => s.slug === slug);
export const getBook = (slug: string) => books.find((b) => b.slug === slug);
export const booksInSeries = (s: Series) => s.readingOrder.map(getBook).filter((b): b is Book => !!b);
/** Books index order: series order, then reading order. */
export const announcedSeries = () => series.filter((s) => s.announced);
export const allBooksInOrder = () => announcedSeries().flatMap(booksInSeries);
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
export const seriesOf = (b: Book) => getSeries(b.series);
