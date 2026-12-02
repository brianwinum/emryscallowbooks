// Launch gate: exits non-zero while any owner-held item is still open.
// Run: npm run prelaunch  (wire into the production build when ready to launch)
import { readFileSync } from "node:fs";

const cfg = readFileSync("content/config.ts", "utf8");
const home = readFileSync("content/home.ts", "utf8");
const book = readFileSync("content/book.ts", "utf8");
const legal = readFileSync("content/legal.ts", "utf8");
const css = readFileSync("app/globals.css", "utf8");

const open = [];
const flag = (cond, msg) => cond && open.push(msg);

flag(/taglineApproved:\s*false/.test(cfg) && !/tagline:\s*null/.test(cfg), "Tagline is the draft line and not owner-confirmed (config.taglineApproved).");
flag(/researchApproved:\s*false/.test(cfg), "About › On the research is PROPOSED, not approved (config.researchApproved).");
flag(/legalApproved:\s*false/.test(cfg), "Privacy and Terms are DRAFT (config.legalApproved).");
flag(/\[(EFFECTIVE DATE|CONTACT MAILBOX)/.test(legal), "Legal pages still contain [PENDING] slots.");
flag(/asin:\s*null/.test(cfg), "ASIN not set — buy links point to # (config.asin).");
flag(/cover:\s*\{[\s\S]*?src:\s*null/.test(book), "Final cover art not in the cover slot (content/book.ts); OG image is the placeholder cover.");
flag(/src:\s*null/.test(home) || /pageArt:[\s\S]*?src:\s*null/.test(book), "Painted art slots still on placeholder treatment.");
flag(/--tex-vellum:\s*url\("data:image\/svg/.test(css), "Textures are still SVG-noise placeholders (app/globals.css).");
flag(!process.env.MAUTIC_FORM_URL || !process.env.MAUTIC_FORM_ID, "Mautic form not configured (MAUTIC_FORM_URL / MAUTIC_FORM_ID).");

if (open.length) {
  console.error(`Launch gate: ${open.length} open item(s)\n- ` + open.join("\n- "));
  process.exit(1);
}
console.log("Launch gate: all owner-held items closed.");
