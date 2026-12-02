/**
 * Site configuration — every launch-blocking value lives here.
 *
 * Nothing in this file is invented: values the owner has not supplied are
 * left as explicit PENDING slots. `npm run prelaunch` fails while any of the
 * gates below are still open. See CONTENT_STATUS.md.
 */

export const SITE_URL = "https://emryscallowbooks.com";

export const config = {
  /**
   * TAGLINE — PENDING (owner is choosing the replacement).
   * The draft line may stand in the build; the site does NOT launch with it
   * unless the owner confirms. Set `taglineApproved: true` only on the
   * owner's written confirmation. Set `tagline` to null to hide the line.
   */
  tagline: "Real history. Real mud. And underneath it, the dead, refusing." as string | null,
  taglineApproved: false,

  /**
   * About › "On the research" — PROPOSED copy (content/about.ts).
   * Built in place for review; does not ship until the owner approves.
   */
  researchApproved: false,

  /** Privacy and Terms — DRAFT text (content/legal.ts). Owner confirms before launch. */
  legalApproved: false,

  /**
   * Amazon (Kindle) — ASIN assigned at publication.
   * While null, every buy link renders href="#" with data-asin-link="pending".
   */
  asin: null as string | null,

  /**
   * Rights mailbox (rights@blackbarrowpress.com) — planned, not yet created.
   * The About page's rights line renders only once this is true (spec §7).
   */
  rightsMailboxLive: false,

  /**
   * Letters form — house Mautic instance. The live form ID/endpoint is
   * supplied separately; set via environment variables (see .env.example):
   *   MAUTIC_FORM_URL   e.g. https://<mautic-host>/form/submit?formId=<id>
   *   MAUTIC_FORM_ID    the numeric form id
   *   MAUTIC_FORM_NAME  the form's alias (Mautic's mauticform[formName])
   *   MAUTIC_EMAIL_FIELD the email field alias (default "email")
   */
} as const;

export function amazonHref(): { href: string; pending: boolean } {
  if (config.asin) return { href: `https://www.amazon.com/dp/${config.asin}`, pending: false };
  return { href: "#", pending: true };
}

/**
 * LAUNCH SWITCH. Until NEXT_PUBLIC_SITE_LIVE=1 is set on the Vercel production
 * environment (only after `npm run prelaunch` passes), every build — including
 * the *.vercel.app production URL — is treated as pre-launch: noindex, draft
 * markers visible, letters form simulated when Mautic is unconfigured.
 */
export const SITE_LIVE = process.env.NEXT_PUBLIC_SITE_LIVE === "1" && process.env.NEXT_PUBLIC_VERCEL_ENV === "production";

/** Draft markers render on every pre-launch build. */
export const SHOW_DRAFT_MARKERS = !SITE_LIVE;
