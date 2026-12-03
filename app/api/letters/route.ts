import { NextResponse } from "next/server";
import { SITE_LIVE } from "@/content/config";

/**
 * Letters form endpoint — the integration point for the house Mautic instance.
 *
 * Configure (Vercel project env, never committed):
 *   MAUTIC_FORM_URL    full submit URL, e.g. https://<mautic-host>/form/submit?formId=<id>
 *   MAUTIC_FORM_ID     numeric form id
 *   MAUTIC_FORM_NAME   form alias (mauticform[formName])
 *   MAUTIC_EMAIL_FIELD email field alias (default "email")
 *
 * Until configured: pre-launch builds simulate success so the flow can be
 * reviewed; the live site returns an error rather than silently dropping the
 * address. Responds JSON to fetch (Accept: application/json); otherwise
 * redirects (JS-off path) to /letters with the resulting state.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Result = { ok: true; simulated?: boolean } | { ok: false; reason: "invalid" | "unavailable" | "upstream" };

async function submit(email: string): Promise<Result> {
  const url = process.env.MAUTIC_FORM_URL;
  const formId = process.env.MAUTIC_FORM_ID;
  if (!url || !formId) {
    if (SITE_LIVE) return { ok: false, reason: "unavailable" };
    return { ok: true, simulated: true };
  }
  const field = process.env.MAUTIC_EMAIL_FIELD || "email";
  const body = new URLSearchParams();
  body.set("mauticform[formId]", formId);
  if (process.env.MAUTIC_FORM_NAME) body.set("mauticform[formName]", process.env.MAUTIC_FORM_NAME);
  body.set(`mauticform[${field}]`, email);
  body.set("mauticform[return]", "");
  try {
    const res = await fetch(url, {
      method: "POST",
      body,
      headers: { "Content-Type": "application/x-www-form-urlencoded", "X-Requested-With": "XMLHttpRequest" },
      redirect: "manual",
      cache: "no-store",
    });
    // Mautic answers XHR submissions with JSON; a 2xx/3xx is accepted.
    if (res.status >= 200 && res.status < 400) return { ok: true };
    return { ok: false, reason: "upstream" };
  } catch {
    return { ok: false, reason: "upstream" };
  }
}

export async function POST(req: Request) {
  const wantsJson = (req.headers.get("accept") || "").includes("application/json");
  let email = "";
  let honeypot = "";
  try {
    const form = await req.formData();
    email = String(form.get("email") || "").trim();
    honeypot = String(form.get("website") || "");
  } catch {
    /* fall through to invalid */
  }

  let result: Result;
  if (honeypot) result = { ok: true }; // quietly accept bots, send nothing
  else if (!EMAIL_RE.test(email) || email.length > 254) result = { ok: false, reason: "invalid" };
  else result = await submit(email);

  if (wantsJson) {
    return NextResponse.json(result, {
      status: result.ok ? 200 : result.reason === "invalid" ? 400 : 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
  const status = result.ok ? "joined" : result.reason === "invalid" ? "invalid" : "error";
  return NextResponse.redirect(new URL(`/letters/?status=${status}#letters-page`, req.url), 303);
}
