/**
 * Site configuration — launch blockers and approvals (v3 handoff §20).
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
   * LAUNCH BLOCKER 1 — TAGLINE (owner choosing; the "Real history." beat is
   * kept and the v3 mockups carry it alone). The hero carries this single
   * value. `null` hides it.
   */
  tagline: "Real history." as string | null,
  taglineApproved: false,

  /** LAUNCH BLOCKER 6 — Mautic form ID(s) supplied (set as env vars; see .env.example). */

  /** LAUNCH BLOCKER 3 — hello@emryscallowbooks.com exists (Contact page + direct-address lines). */
  authorMailboxLive: false,
  /** About rights-email line joins only when the press mailbox exists (§7.7). */
  pressRightsMailboxLive: false,

  /** LAUNCH BLOCKER 5 — legal trio texts confirmed by the owner. */
  legalApproved: false,

  /** APPROVALS — built in place, flagged; do not ship until approved (v3 §20). */
  researchApproved: false, // About › On the research (§14)
  editorialPolicyApproved: false, // §17
  contentNotesApproved: false, // Book 1 notes (§16)
  // Daybook entries Nº 2 and Nº 3: per-entry `status` in content/daybook.ts

  /**
   * The free tale (§10). Null = the giveaway slot renders nothing, the footer
   * tale line and the /letters/ carry item are absent, and /free-tale/ 404s.
   * Copy is supplied when the tale is written.
   */
  magnet: null as null | { title: string; headline: string; offerLine: string; hook: string[]; cover: string; coverAlt: string },

  /**
   * Footer social row (§5.3) — present from launch in the "profiles coming
   * soon" state; each platform becomes a link when its handle is claimed.
   */
  social: [
    { label: "Instagram", href: null },
    { label: "Facebook", href: null },
    { label: "X", href: null },
    { label: "Threads", href: null },
    { label: "LinkedIn", href: null },
  ] as { label: string; href: string | null }[],

  /**
   * Letters + Contact forms — house Mautic instance (supplied at integration),
   * set as environment variables (see .env.example), never committed.
   */
} as const;


/**
 * LAUNCH SWITCH. Until NEXT_PUBLIC_SITE_LIVE=1 is set on Vercel production
 * (only after `npm run prelaunch` passes), every build — including the
 * *.vercel.app production URL — is pre-launch: noindex, draft markers
 * visible, forms simulated when Mautic is unconfigured.
 */
export const SITE_LIVE = process.env.NEXT_PUBLIC_SITE_LIVE === "1" && process.env.NEXT_PUBLIC_VERCEL_ENV === "production";

/** Draft markers render on every pre-launch build. */
export const SHOW_DRAFT_MARKERS = !SITE_LIVE;
