# Content status — what is final, what is flagged

Run `npm run prelaunch` to list every open gate. The site does not launch while it fails. Launching = setting `NEXT_PUBLIC_SITE_LIVE=1` on Vercel production.

## PROPOSED (owner approval required before it ships)
- **About › "On the research"** — `content/about.ts` (`research`), from the build handoff appendix. Gate: `config.researchApproved`.

## DRAFT (owner confirms final text before launch)
- **Privacy** and **Terms** — `content/legal.ts`. House pattern: cookie-free analytics; form data delivered to the press's Purelymail mailboxes; New York governing law. `[EFFECTIVE DATE]` and `[CONTACT MAILBOX]` are pending slots. Gate: `config.legalApproved`.

## PENDING (marked slots — never fill with guesses)
| Item | Where | Notes |
|---|---|---|
| Tagline | `config.tagline` / `config.taglineApproved` | Draft line stands in the build; does not launch unless the owner confirms. `null` hides it. |
| Cover art (1600×2560) | `content/book.ts` → `cover.src` | Register placeholder until final art is verified. Also becomes the OG image. |
| Painted art | `content/home.ts` (`hero.art`, series `art`), `content/book.ts` (`pageArt`, three `world[].art`) | Drop the file into `public/art/` and set `src`; layout does not change. Alt text is written for the intended paintings — revise it to describe the final art. The Enemy detail is not yet briefed (alt empty). |
| Amazon / ASIN | `config.asin` | Until set: `href="#"` and `data-asin-link="pending"` on every buy link. |
| Mautic form | env `MAUTIC_FORM_URL`, `MAUTIC_FORM_ID`, `MAUTIC_FORM_NAME`, `MAUTIC_EMAIL_FIELD` | Integration point: `app/api/letters/route.ts`. Unconfigured: previews simulate success; production returns an error. |
| Rights mailbox | `config.rightsMailboxLive` | About's rights line renders only once rights@ exists (spec §7). |
| Textures | `app/globals.css` `--tex-vellum` / `--tex-stone` / `--tex-wood` | Still the mockup's SVG-noise stand-ins; replace with scanned material textures. |
| Marks | `components/Marks.tsx`, `public/icon.svg` | Seal and iron ring are CSS stand-ins; replace with engraved/painted mark art. |

## NOT SPECCED (build placeholders — owner to replace or approve)
- Letters error/pending strings — `content/letters.ts` → `unspecced`.
- Page titles/descriptions for The Book, About, Letters, Privacy, Terms (only the Home title and the meta description are specced).
- About page section label "ABOUT" and "The Press" as a heading.

## Fences (do not cross)
- Firewall: no link, mention, shared branding, analytics ID or anything else shared with any other author, press, site or agency.
- No future-series names anywhere — including comments and metadata. The shelf ships with one panel.
- No photograph of a person; no credentials beyond the canonical bio and the approved research section.
- No social icons until handles are claimed; no postal address until one is set.
- Copy is verbatim. If a string seems wrong, flag it; do not fix it.
