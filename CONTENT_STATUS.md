# Content status (v3 handoff §20)

`npm run prelaunch` enforces the items marked ⛔.

## Launch blockers
- ⛔ **1 Tagline** — owner choosing. `config.tagline` carries "Real history." (the beat the v3 mockups show); `config.taglineApproved`.
- ⛔ **2 ASIN + Amazon link** — `catalogue.ts › biblio.asin`. Until set, buy buttons render the dashed FORTHCOMING stamp. Publication date also null until set.
- ⛔ **3 Mailbox** — hello@emryscallowbooks.com (`config.authorMailboxLive`). Contact page, direct-address lines, Content Notes and Editorial Policy closings depend on it. Contact is out of the sitemap until live.
- ⛔ **4 Cover art** — final 1600×2560 render, verified, into `cover.src`.
- ⛔ **5 Legal trio** — DRAFT texts in `content/legal.ts`; `config.legalApproved`.
- ⛔ **6 Mautic** — letters and contact form IDs (`MAUTIC_FORM_*`, `MAUTIC_CONTACT_FORM_*`, see `.env.example`).

## Approvals (built in place, flagged on pre-launch builds)
- ⛔ About › *On the research* — PROPOSED (`config.researchApproved`).
- ⛔ Editorial Policy (`config.editorialPolicyApproved`).
- ⛔ Book 1 content notes (`config.contentNotesApproved`).
- ⛔ Daybook Nº 2 *Basil the Accountant* — draft text supplied (`status: "draft"`). Spelling "Allelenjhon" kept as supplied; owner to confirm.
- ⛔ Daybook Nº 3 *Why the Runes Cost Memories* — text not supplied (`status: "pending"`, no entry page).

## Art pending (all slots show labelled placeholders)
- ⛔ Home hero — barrow-door painting, wide crop (`hero-barrow-door`).
- ⛔ The seal — engraved/wax mound-and-door (`seal`; header, footer, About, Podcast, 404).
- ⛔ Rune-Bound series mark (`mark-rune-bound`; shelf, Books index, series page).
- ⛔ Rune-Bound series art — Constantinople painting, 16:10 (`series-art-rune-bound`).
- ⛔ Cover (blocker 4).
- ⛔ Show art, painted, 3000×3000 exactly (podcast live state).
- Free-tale cover (only when the tale exists).
- OG images: placeholders in `public/og/` until art arrives.

## Owner to confirm
- Design labels the v3 mockups added (eyebrows, button labels) — marked `// design label` in `content/pages.ts`.
- Reading times and the Book 2 keeping line ("The Bound who survived the winter carry its debts with them.") come from the mockup brief.
- The featured blurb (§9.1) says "the school that keeps the Bound"; the KDP description says "a court physician". Both kept verbatim.
- NOT SPECCED strings in `content/pages.ts`: form pending/error messages.
- Press rights mailbox line on About (`config.pressRightsMailboxLive`, address not supplied).

## Owner's, outside the build
Social handles (`config.social`, row shows "profiles coming soon" until set) · the free tale (`config.magnet`, `/free-tale/`) · podcast recording (episodes `published: true`, `show.state: "live"`, `show.platforms`).
