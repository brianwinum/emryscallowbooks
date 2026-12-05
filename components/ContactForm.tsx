"use client";

import { useRef, useState, useEffect } from "react";
import { contact } from "@/content/pages";

type Status = "idle" | "submitting" | "success" | "invalid" | "error";

/**
 * §15 — name, email, message only. Posts to /api/contact/, which forwards to
 * the house Mautic contact form (notification → the author's Purelymail
 * mailbox). JS off: native POST, 303 back to /contact/?status=sent.
 */
export function ContactForm({ initialStatus = "idle" }: { initialStatus?: Status }) {
  const [status, setStatus] = useState<Status>(initialStatus);
  const okRef = useRef<HTMLParagraphElement>(null);
  const u = contact.unspecced;
  const L = contact.labels;

  useEffect(() => {
    if (status === "success" && initialStatus !== "success") okRef.current?.focus();
  }, [status, initialStatus]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) return setStatus("invalid");
    setStatus("submitting");
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reason?: string };
      setStatus(res.ok && data.ok ? "success" : data.reason === "invalid" ? "invalid" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div id="contact-form" className="contact-box">
        <p ref={okRef} tabIndex={-1} role="status" className="join-success">
          {contact.success}
        </p>
      </div>
    );
  }
  const msg = status === "invalid" ? u.invalid : status === "error" ? u.error : "";
  const clear = () => (status === "invalid" || status === "error") && setStatus("idle");
  return (
    <div id="contact-form" className="contact-box">
      <form className="contact-form" action="/api/contact/" method="post" onSubmit={onSubmit} noValidate aria-describedby="contact-note">
        <div className="hp" aria-hidden="true">
          <label>
            Leave this empty
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label htmlFor="c-name">{L.name}</label>
        <input id="c-name" className="field" name="name" required maxLength={200} autoComplete="name" onChange={clear} aria-invalid={status === "invalid" || undefined} />
        <label htmlFor="c-email">{L.email}</label>
        <input id="c-email" className="field" type="email" name="email" required maxLength={254} autoComplete="email" onChange={clear} aria-invalid={status === "invalid" || undefined} />
        <label htmlFor="c-message">{L.message}</label>
        <textarea id="c-message" className="field" name="message" required rows={6} maxLength={5000} onChange={clear} aria-invalid={status === "invalid" || undefined} />
        <div className="contact-submit">
          <button type="submit" className="btn btn-primary" disabled={status === "submitting"} aria-busy={status === "submitting"}>
            {status === "submitting" ? u.submitting : L.submit}
          </button>
          <p id="contact-note" className="small-print">
            {contact.fieldsNote}
          </p>
        </div>
        <p className="form-msg" role="alert">
          {msg}
        </p>
      </form>
    </div>
  );
}
