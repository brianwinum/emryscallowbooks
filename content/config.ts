/**
 * Site configuration — launch blockers and approvals (MASTER handoff §11).
 *
 * Nothing here is invented. Values the owner has not supplied are explicit
 * PENDING slots. `npm run prelaunch` fails while any gate is open.
 * See CONTENT_STATUS.md.
 */

export const SITE_URL = "https://emryscallowbooks.com";
export const PRESS_URL = "https://blackbarrowpress.com";
export const AUTHOR_MAILBOX = "hello@emryscallowbooks.com";

export const config = {
  /**
   * LAUNCH BLOCKER 1 — TAGLINE (owner choosing; the "Real history." opening
   * beat is kept). The hero carries this single value; the footer promise
   * line takes the same value once approved. `null` hides it in the hero.
   */
  tagline: "Real history. Real mud. And underneath it, the dead, refusing." as string | null,
  taglineApproved: false,

  /** LAUNCH BLOCKER 3 — hello@emryscallowbooks.com exists (Contact page + direct-address lines). */
  authorMailboxLive: false,
  /** About rights-email line joins only when the press mailbox exists (§7.7). */
  pressRightsMailboxLive: false,

  /** LAUNCH BLOCKER 5 — legal trio texts confirmed by the owner. */
  legalApproved: false,

  /** APPROVALS — built in place, flagged; do not ship until approved. */
  researchApproved: false, // About › On the research (§7.7)
  editorialPolicyApproved: false, // §7.11
  contentNotesApproved: false, // Book 1 notes (§7.12)

  /** Lead magnet (§3.3 / §7.8). Ships empty and unrendered until the tale exists. */
  magnet: null as null | { title: string; offerLine: string; cover: string; coverAlt: string },

  /** Social handles (§3.4) — row does not exist until handles are claimed. */
  social: [] as { label: string; href: string }[],

  /**
   * Letters + Contact forms — house Mautic instance (supplied at integration),
   * set as environment variables (see .env.example), never committed.
   */
} as const;

/** The footer promise line (§3.4): the tagline once approved, else the fallback. */
export function promiseLine() {
  return config.taglineApproved && config.tagline ? config.tagline : "Historical fiction and horror from Black Barrow Press.";
}

/**
 * LAUNCH SWITCH. Until NEXT_PUBLIC_SITE_LIVE=1 is set on Vercel production
 * (only after `npm run prelaunch` passes), every build — including the
 * *.vercel.app production URL — is pre-launch: noindex, draft markers
 * visible, forms simulated when Mautic is unconfigured.
 */
export const SITE_LIVE = process.env.NEXT_PUBLIC_SITE_LIVE === "1" && process.env.NEXT_PUBLIC_VERCEL_ENV === "production";

/** Draft markers render on every pre-launch build. */
export const SHOW_DRAFT_MARKERS = !SITE_LIVE;
