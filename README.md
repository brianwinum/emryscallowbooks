# emryscallowbooks.com

Author site for Emrys Callow — historical fiction and horror from Black Barrow Press, launching with *The Night Charter*, Book 1 of The Rune-Bound.
Built to the v3 site build handoff and the v3 "Cinematic Dark" mockups (2026-12-05). Next.js (App Router) on Vercel.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run prelaunch  # launch gate — fails while any blocker or approval is open
```

## Where things live

- `content/catalogue.ts` — series and books (v3 §4). Every book/series page, the Books index, the featured slot, the series shelf, the footer and the sitemap render from it. **Adding a book or series is a data entry.** The full description and excerpt come from `content/blurb.ts` and `content/excerpt.ts`, generated from the KDP package and the final manuscript, never retyped.
- `content/daybook.ts` — The Daybook entries (`/blog/`), category stamps.
- `content/podcast.ts` — The Black Ledger show and episodes (`/podcast/`). Episodes stay off the site until `published: true`; the index switches from *announced* to *live* via `show.state`.
- `content/pages.ts` — page copy, verbatim from the handoff. Strings marked NOT SPECCED await owner wording.
- `content/legal.ts` — Privacy, Terms, Accessibility (DRAFT).
- `content/config.ts` — launch blockers, approvals, magnet slot, social handles, the launch switch.
- `CONTENT_STATUS.md` — every PENDING / DRAFT / PROPOSED / APPROVAL item.

## Behaviour

- **Buy links** derive from the ASIN. No ASIN → the word *Forthcoming*, never a dead button.
- **Letters form** posts to `/api/letters` → house Mautic (double opt-in on the Mautic side). **Contact form** posts to `/api/contact` → a second Mautic form whose notification delivers to the author mailbox. Both work with JavaScript off. Env vars in `.env.example`.
- **Art slots** render a striped placeholder naming the slot (e.g. `hero-barrow-door`, `cover-the-night-charter`) until the painting's `src` is set — see `components/ArtSlot.tsx`.
- **Magnet slot** and `/free-tale/` stay unrendered (the route 404s) until `config.magnet` is set.
- **Analytics**: Vercel Web Analytics — cookie-free, scoped to this project. No cookie banner.
- **Launch switch**: until `NEXT_PUBLIC_SITE_LIVE=1` is set on Vercel production, every build is pre-launch: `noindex`, robots disallow, review markers on draft items, forms simulated if Mautic is unconfigured, unrecorded episodes viewable as unlisted template previews. Set it only after `npm run prelaunch` passes.
- `/the-night-charter` (the 2026-12-02 URL) redirects permanently to `/books/the-night-charter/`.
