import { NextResponse } from "next/server";
import { SITE_LIVE } from "@/content/config";

/**
 * Contact form endpoint (§7.10, §8) — the house form pattern: a Mautic form
 * whose notification email delivers to the author's Purelymail mailbox.
 *
 * Configure (Vercel project env, never committed):
 *   MAUTIC_CONTACT_FORM_URL    full submit URL, e.g. https://<mautic-host>/form/submit?formId=<id>
 *   MAUTIC_CONTACT_FORM_ID     numeric form id
 *   MAUTIC_CONTACT_FORM_NAME   form alias (mauticform[formName])
 *   MAUTIC_CONTACT_FIELDS      optional "name,email,message" field aliases, in that order
 *
 * Until configured: pre-launch builds simulate delivery so the flow can be
 * reviewed; the live site returns an error rather than dropping a message.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type Result = { ok: true; simulated?: boolean } | { ok: false; reason: "invalid" | "unavailable" | "upstream" };

async function submit(name: string, email: string, message: string): Promise<Result> {
  const url = process.env.MAUTIC_CONTACT_FORM_URL;
  const formId = process.env.MAUTIC_CONTACT_FORM_ID;
  if (!url || !formId) return SITE_LIVE ? { ok: false, reason: "unavailable" } : { ok: true, simulated: true };
  const [fName, fEmail, fMessage] = (process.env.MAUTIC_CONTACT_FIELDS || "name,email,message").split(",").map((s) => s.trim());
  const body = new URLSearchParams();
  body.set("mauticform[formId]", formId);
  if (process.env.MAUTIC_CONTACT_FORM_NAME) body.set("mauticform[formName]", process.env.MAUTIC_CONTACT_FORM_NAME);
  body.set(`mauticform[${fName}]`, name);
  body.set(`mauticform[${fEmail}]`, email);
  body.set(`mauticform[${fMessage}]`, message);
  body.set("mauticform[return]", "");
  try {
    const res = await fetch(url, {
      method: "POST",
      body,
      headers: { "Content-Type": "application/x-www-form-urlencoded", "X-Requested-With": "XMLHttpRequest" },
      redirect: "manual",
      cache: "no-store",
    });
    return res.status >= 200 && res.status < 400 ? { ok: true } : { ok: false, reason: "upstream" };
  } catch {
    return { ok: false, reason: "upstream" };
  }
}

export async function POST(req: Request) {
  const wantsJson = (req.headers.get("accept") || "").includes("application/json");
  let name = "", email = "", message = "", honeypot = "";
  try {
    const f = await req.formData();
    name = String(f.get("name") || "").trim();
    email = String(f.get("email") || "").trim();
    message = String(f.get("message") || "").trim();
    honeypot = String(f.get("website") || "");
  } catch {
    /* invalid */
  }
  let result: Result;
  if (honeypot) result = { ok: true };
  else if (!name || name.length > 200 || !EMAIL_RE.test(email) || email.length > 254 || !message || message.length > 5000)
    result = { ok: false, reason: "invalid" };
  else result = await submit(name, email, message);

  if (wantsJson) {
    return NextResponse.json(result, { status: result.ok ? 200 : result.reason === "invalid" ? 400 : 503, headers: { "Cache-Control": "no-store" } });
  }
  const status = result.ok ? "sent" : result.reason === "invalid" ? "invalid" : "error";
  return NextResponse.redirect(new URL(`/contact/?status=${status}#contact-form`, req.url), 303);
}
