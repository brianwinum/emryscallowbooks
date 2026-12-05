# Content status (v3 handoff §20)

`npm run prelaunch` enforces the items marked ⛔.

## Launch blockers
- ✅ **1 Tagline** — locked by the owner 2026-12-05: "Real history. Buried is not the same as gone." Hero only.
- ⛔ **2 ASIN + Amazon link** — `catalogue.ts › biblio.asin`. Until set, buy buttons render the dashed FORTHCOMING stamp. Publication date also null until set.
- ⛔ **3 Mailbox** — hello@emryscallowbooks.com (`config.authorMailboxLive`). Contact page, direct-address lines, Content Notes and Editorial Policy closings depend on it. Contact is out of the sitemap until live.
- ✅ **4 Cover art** — locked final cover (1600×2560) in `public/covers/the-night-charter.jpg` (fix package 2026-12-05).
- ⛔ **5 Legal trio** — DRAFT texts in `content/legal.ts`; `config.legalApproved`; effective date `PENDING.effectiveDate` (the "Effective …" sentence is held until set).
- ⛔ **6 Mautic** — letters and contact form IDs (`MAUTIC_FORM_*`, `MAUTIC_CONTACT_FORM_*`, see `.env.example`).

## Approvals (built in place, flagged on pre-launch builds)
- ⛔ About › *On the research* — PROPOSED (`config.researchApproved`).
- ⛔ Editorial Policy (`config.editorialPolicyApproved`).
- ⛔ Book 1 content notes (`config.contentNotesApproved`).
- ✅ Daybook Nº 2 *Basil the Accountant* and Nº 3 *Why the Runes Cost Memories* — approved by the owner 2026-12-05 and published, dated 2026-12-05. Nº 2 spelling "Allelenjhon" kept as supplied.
- Daybook dates: Nº 1 has no publication date yet (`date`/`updated` null → no date line renders). Set at publication.

## Art
- ✅ Home hero — `public/art/hero-barrow-door.png` (1741×979). Crop focal point set in `app/page.tsx` (`position`).
- ✅ Rune-Bound series art — `public/art/series-art-rune-bound.jpg` (2560×1600); also the series page OG image.
- ✅ Cover (blocker 4).
- ✅ The seal — `public/art/seal-stone.jpg` (pale stone medallion, supplied 12-05, replaces the dark seal); favicon and touch icons from it, 64px icon is the owner's own 64px file.
- ✅ Rune-Bound series mark — `public/art/mark-rune-bound-medallion.jpg` (iron knot medallion, replaced the signet ring 2026-12-05), cropped to its rim; one file at every size.
- ✅ Show art — `public/art/show-black-ledger.jpg`, 3000×3000 (owner-supplied 2026-12-05): ledger by lamplight. Shown now (owner 12-05): podcast hero and home podcast block use the mockup art-left layout in place of the seal; also the podcast share image. Listen-on row appears once real platform links are set.
- Free-tale cover (only when the tale exists).
- OG images: placeholders in `public/og/` until art arrives.

## Public render rule (fix package 2026-12-05, F1)
No internal labels or literal placeholders render on any page: approval-gated sections render in their public state without stamps; the launch gate (`npm run prelaunch`) is where open items are tracked.

## Owner to confirm
- Design labels the v3 mockups added (eyebrows, button labels) — marked `// design label` in `content/pages.ts`.
- Reading times and the Book 2 keeping line ("The Bound who survived the winter carry its debts with them.") come from the mockup brief.
- The featured blurb (§9.1) says "the school that keeps the Bound"; the KDP description says "a court physician". Both kept verbatim.
- NOT SPECCED strings in `content/pages.ts`: form pending/error messages.
- Press rights mailbox line on About (`config.pressRightsMailboxLive`, address not supplied).

## Owner's, outside the build
Social handles (`config.social`, row shows "profiles coming soon" until set) · the free tale (`config.magnet`, `/free-tale/`) · podcast recording (episodes `published: true`, `show.state: "live"`, `show.platforms`).
