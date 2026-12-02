"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { letters } from "@/content/letters";
import { Rich } from "./Rich";
import { Seal } from "./Marks";

type Status = "idle" | "submitting" | "success" | "invalid" | "error";

/**
 * Letters panel (Home section + /letters page).
 *
 * INTEGRATION POINT — the form posts to /api/letters (app/api/letters/route.ts),
 * which forwards to the house Mautic instance configured by environment
 * variables. Field contract: one email field; submit "Join the letters";
 * success replaces the panel in place.
 *
 * Degrades with JS off: the native form POSTs to /api/letters, which
 * redirects to /letters?status=joined and the success state renders
 * server-side.
 */
export function LettersPanel({
  initialStatus = "idle",
  headingLevel = "h2",
  id = "letters",
}: {
  initialStatus?: Status;
  headingLevel?: "h1" | "h2";
  id?: string;
}) {
  const [status, setStatus] = useState<Status>(initialStatus);
  const successRef = useRef<HTMLParagraphElement>(null);
  const H = headingLevel;

  useEffect(() => {
    if (status === "success" && initialStatus !== "success") successRef.current?.focus();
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
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reason?: string };
      if (res.ok && data.ok) setStatus("success");
      else setStatus(data.reason === "invalid" ? "invalid" : "error");
    } catch {
      setStatus("error");
    }
  }

  const done = status === "success";
  const msg =
    status === "invalid" ? letters.unspecced.invalid : status === "error" ? letters.unspecced.error : null;

  return (
    <section id={id} className="letters-wrap" aria-labelledby={`${id}-heading`}>
      <div className="vellum letters-panel">
        <H id={`${id}-heading`} className="letters-heading">
          {letters.heading}
        </H>
        {done ? (
          <div className="letters-success">
            <Seal size={72} />
            <p ref={successRef} tabIndex={-1} role="status">
              <Rich text={letters.success} />
            </p>
          </div>
        ) : (
          <>
            {letters.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="letters-copy">
                {p}
              </p>
            ))}
            <form
              className="letters-form"
              action="/api/letters"
              method="post"
              onSubmit={onSubmit}
              noValidate
              aria-describedby={msg ? `${id}-msg` : undefined}
            >
              <div className="hp" aria-hidden="true">
                <label>
                  Leave this empty
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <label htmlFor={`${id}-email`} className="sr-only">
                Email address
              </label>
              <input
                id={`${id}-email`}
                className="letters-field"
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder={letters.placeholder}
                aria-invalid={status === "invalid" || undefined}
                onChange={() => (status === "invalid" || status === "error") && setStatus("idle")}
              />
              <button type="submit" className="btn btn-wax" disabled={status === "submitting"} aria-busy={status === "submitting"}>
                {status === "submitting" ? letters.unspecced.submitting : letters.submit}
              </button>
            </form>
            <p id={`${id}-msg`} className="letters-msg" role="alert">
              {msg}
            </p>
            <p className="letters-privacy">
              {letters.privacyLine} <Link href="/privacy">{letters.privacyLink}</Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
