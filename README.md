# emryscallowbooks.com

Author site for Emrys Callow — *The Night Charter*, Book 1 of The Rune-Bound (Black Barrow Press).
Next.js (App Router) on Vercel.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run prelaunch  # launch gate — fails while owner-held items are open
```

- **Copy** lives in `content/` and is verbatim from the owner's specs, the KDP listing package and the FINAL manuscript excerpt. Blurb and excerpt files are generated from those sources, not retyped.
- **Launch-blocking values** live in `content/config.ts`. See `CONTENT_STATUS.md` for every PROPOSED, DRAFT and PENDING item.
- **Featured book and series shelf** are data (`content/home.ts`): rotate the featured slot or add a shelf panel without layout changes.
- **Letters form** posts to `/api/letters`, which forwards to the house Mautic instance (env vars in `.env.example`). Works with JavaScript off.
- **Analytics**: Vercel Web Analytics — cookie-free, scoped to this project. No cookie banner.
- **Launch switch**: until `NEXT_PUBLIC_SITE_LIVE=1` is set on Vercel production, every build (including the production *.vercel.app URL) is pre-launch: `noindex`, dashed review markers on draft items, letters form simulated if Mautic is unconfigured. Set it only after `npm run prelaunch` passes.
