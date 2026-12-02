/**
 * About page copy.
 * - Canonical bio: verbatim from site-specs §3 ABOUT (persona lock).
 * - "On the research": PROPOSED — from the build handoff appendix. Owner's
 *   approval required before it ships (config.researchApproved).
 * - The Press: verbatim from site-specs §3. The rights line renders only once
 *   the rights mailbox exists (config.rightsMailboxLive).
 * No biography, no birthplace, no photograph — by design.
 */

export const about = {
  label: "ABOUT",
  bio: "Emrys Callow writes historical fiction about the centuries when the dead were a practical problem. The Rune-Bound novels are published by Black Barrow Press.",
  research: {
    status: "PROPOSED" as const,
    heading: "On the research",
    paragraphs: [
      "The Varangian Guard were real: Norse and later English axemen who served the Byzantine emperors as their personal guard for three centuries, far from home, in the richest city in the world. Basil II, on the throne through the years of *The Night Charter*, was real too — a soldier-emperor who spent his reign at war, died undefeated, and left a full treasury his successors spent in a generation.",
      "The Rune-Bound are not real. No charter bound them, no emperor signed for them, and no rune has ever cost a man his mother's face. But the binding is built the way the period built things: out of oaths and inventories, guild rules and church courts, prices agreed in advance and entered in a book. The horror in these novels is invented. The world it moves through is not — or is as close to not as a thousand years allows.",
      "That is the bargain of the series: real history, and the dead walking in it as if they had paperwork.",
    ],
  },
  press: {
    heading: "The Press",
    text: "Black Barrow Press publishes the historical fiction and horror of Emrys Callow.",
    rightsLabel: "Rights and press enquiries:",
    rightsEmail: "rights@blackbarrowpress.com",
  },
};
