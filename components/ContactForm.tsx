"use client";

import { useRef, useState, useEffect } from "react";
import { contact } from "@/content/pages";
import { Seal } from "./Marks";

type Status = "idle" | "submitting" | "success" | "invalid" | "error";

/**
 * §7.10 / §8 — name, email, message only. Posts to /api/contact, which
 * forwards to the house Mautic contact form (its notification delivers to
 * the author's Purelymail mailbox). JS off: native POST, 303 back to
 * /contact/?status=sent with the confirmation rendered server-side.
 */
export function ContactForm({ initialStatus = "idle" }: { initialStatus?: Status }) {
  const [status, setStatus] = useState<Status>(initialStatus);
  const okRef = useRef<HTMLParagraphElement>(null);
  const u = contact.unspecced;

  useEffect(() => {
    if (status === "success" && initialStatus !== "success") okRef.current?.focus();
  }, [status, initialStatus]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setStatus("invalid");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reason?: string };
      if (res.ok && data.ok) setStatus("success");
      else setStatus(data.reason === "invalid" ? "invalid" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div id="contact-form" className="vellum contact-panel contact-success">
        <Seal size={64} />
        <p ref={okRef} tabIndex={-1} role="status">
          {contact.success}
        </p>
      </div>
    );
  }

  const msg = status === "invalid" ? u.invalid : status === "error" ? u.error : null;
  const clear = () => (status === "invalid" || status === "error") && setStatus("idle");

  return (
    <div id="contact-form" className="vellum contact-panel">
      <form className="contact-form" action="/api/contact/" method="post" onSubmit={onSubmit} noValidate aria-describedby={msg ? "contact-msg" : "contact-note"}>
        <div className="hp" aria-hidden="true">
          <label>
            Leave this empty
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label htmlFor="c-name">{u.name}</label>
        <input id="c-name" className="letters-field" name="name" required maxLength={200} autoComplete="name" onChange={clear} aria-invalid={status === "invalid" || undefined} />
        <label htmlFor="c-email">{u.email}</label>
        <input id="c-email" className="letters-field" type="email" name="email" required maxLength={254} autoComplete="email" onChange={clear} aria-invalid={status === "invalid" || undefined} />
        <label htmlFor="c-message">{u.message}</label>
        <textarea id="c-message" className="letters-field" name="message" required rows={7} maxLength={5000} onChange={clear} aria-invalid={status === "invalid" || undefined} />
        <p id="contact-note" className="contact-note">{contact.fieldsNote}</p>
        <button type="submit" className="btn btn-wax" disabled={status === "submitting"} aria-busy={status === "submitting"}>
          {status === "submitting" ? u.submitting : u.submit}
        </button>
        <p id="contact-msg" className="letters-msg" role="alert">
          {msg}
        </p>
      </form>
    </div>
  );
}
