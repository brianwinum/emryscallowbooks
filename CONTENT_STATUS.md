# Content status (MASTER handoff §11)

`npm run prelaunch` enforces the items marked ⛔.

## Launch blockers
- ⛔ **Tagline** — owner choosing. Draft line carried in `config.tagline`; footer promise line takes it once `taglineApproved`.
- ⛔ **ASIN + Amazon link** — `catalogue.ts › biblio.asin`. Until set, buy buttons read *Forthcoming*. Publication date also null until set.
- ⛔ **Mailbox** — hello@emryscallowbooks.com (`config.authorMailboxLive`). Contact page, direct-address lines and the Editorial Policy closing depend on it. Contact is out of the sitemap until live.
- ⛔ **Cover art** — final 1600×2560 render, verified, into `cover.src`.
- ⛔ **Legal trio** — DRAFT texts in `content/legal.ts`, `[EFFECTIVE DATE]` slot; `config.legalApproved`.

## Approvals (built in place, flagged)
- ⛔ About › *On the research* — PROPOSED (`config.researchApproved`).
- ⛔ Editorial Policy (`config.editorialPolicyApproved`).
- ⛔ Book 1 content notes (`config.contentNotesApproved`).

## Assets pending
- ⛔ Painted art: home hero, series panel, three world entries (world-enemy also needs alt text), book-page backdrop.
- ⛔ Show art, painted, 3000×3000 exactly.
- ⛔ Marks: imprint seal and Rune-Bound knot (CSS stand-ins in `components/Marks.tsx`).
- ⛔ Material textures (SVG-noise stand-ins in `app/globals.css`).
- OG images: register placeholders in `public/og/` until art arrives.

## Integration pending
- ⛔ Letters Mautic form (`MAUTIC_FORM_*`).
- ⛔ Contact Mautic form (`MAUTIC_CONTACT_FORM_*`).

## Copy pending (not in the package)
- Series page expanded promise (`promiseExpanded: null` — shelf promise stands in, marked).
- Daybook entry bodies, including Nº 1's opening (index, template, standfirsts are live).
- Book one-line hook — the Book page's italic line stands in on the Books index.
- NOT SPECCED strings in `content/pages.ts`: form pending/error messages, contact field labels and submit, 404 link labels.
- Press rights mailbox line on About (`config.pressRightsMailboxLive`, address not supplied).

## Owner's, outside the build
Social handles (footer row appears when `config.social` has entries) · imprint postal address (footer stays address-free) · the free tale (`config.magnet`, `/free-tale/`) · podcast recording (episodes `published: true`, `show.state: "live"`, `show.platforms`).
