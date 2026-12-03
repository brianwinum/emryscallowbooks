// Launch gate (MASTER handoff §11): exits non-zero while any launch blocker
// or approval is still open. Run before setting NEXT_PUBLIC_SITE_LIVE=1.
// Run: npm run prelaunch
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(p, "utf8");
const cfg = read("content/config.ts");
const cat = read("content/catalogue.ts");
const pages = read("content/pages.ts");
const legal = read("content/legal.ts");
const podcast = read("content/podcast.ts");
const marks = read("components/Marks.tsx");
const css = read("app/globals.css");

const open = [];
const flag = (cond, msg) => cond && open.push(msg);

// Launch blockers
flag(/taglineApproved:\s*false/.test(cfg), "BLOCKER 1 — Tagline not owner-chosen (config.taglineApproved).");
flag(/asin:\s*null/.test(cat), "BLOCKER 2 — ASIN not set; buy buttons render Forthcoming (catalogue biblio.asin).");
flag(/authorMailboxLive:\s*false/.test(cfg), "BLOCKER 3 — hello@emryscallowbooks.com not live (config.authorMailboxLive); Contact must not ship.");
flag(/cover:\s*\{[^}]*src:\s*null/.test(cat), "BLOCKER 4 — Final cover not in the cover slot (catalogue cover.src).");
flag(/legalApproved:\s*false/.test(cfg) || /\[EFFECTIVE DATE/.test(legal), "BLOCKER 5 — Legal trio is DRAFT or has [PENDING] slots (config.legalApproved, content/legal.ts).");

// Approvals
flag(/researchApproved:\s*false/.test(cfg), "APPROVAL — About › On the research is PROPOSED (config.researchApproved).");
flag(/editorialPolicyApproved:\s*false/.test(cfg), "APPROVAL — Editorial Policy not approved (config.editorialPolicyApproved).");
flag(/contentNotesApproved:\s*false/.test(cfg), "APPROVAL — Book 1 content notes not approved (config.contentNotesApproved).");

// Supplied assets and integration
flag(/src:\s*null/.test(cat) || /src:\s*null/.test(pages), "ASSETS — Painted art slots still on placeholder treatment (hero, series, world, book page).");
flag(/alt:\s*""/.test(cat), "ASSETS — An art slot has no alt text yet (world-enemy).");
flag(/src:\s*null as string \| null, alt: "Show art/.test(podcast), "ASSETS — Show art (3000×3000) not supplied; podcast OG is the placeholder.");
flag(/PLACEHOLDER MARKS/.test(marks), "ASSETS — Seal and knot marks are CSS stand-ins (components/Marks.tsx).");
flag(/--tex-vellum:\s*url\("data:image\/svg/.test(css), "ASSETS — Textures are SVG-noise placeholders (app/globals.css).");
flag(!process.env.MAUTIC_FORM_URL || !process.env.MAUTIC_FORM_ID, "INTEGRATION — Letters Mautic form not configured (MAUTIC_FORM_URL / MAUTIC_FORM_ID).");
flag(!process.env.MAUTIC_CONTACT_FORM_URL || !process.env.MAUTIC_CONTACT_FORM_ID, "INTEGRATION — Contact Mautic form not configured (MAUTIC_CONTACT_FORM_URL / MAUTIC_CONTACT_FORM_ID).");

if (open.length) {
  console.error(`Launch gate: ${open.length} open item(s)\n- ` + open.join("\n- "));
  process.exit(1);
}
console.log("Launch gate: all owner-held items closed.");
