"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { letters } from "@/content/pages";
import { config } from "@/content/config";
import { Rich } from "./Rich";
import { Seal } from "./Marks";

type Status = "idle" | "submitting" | "success" | "invalid" | "error";

/**
 * §3.2 — the letters form, one component used everywhere.
 *
 * INTEGRATION POINT — posts to /api/letters (app/api/letters/route.ts), which
 * forwards to the house Mautic instance configured by environment variables
 * (double opt-in runs on the Mautic side). Success replaces the panel in place.
 *
 * Degrades with JS off: the native form POSTs to /api/letters, which
 * redirects to /letters/?status=joined and the success state renders
 * server-side.
 *
 * §3.3 — the magnet slot renders only when config.magnet is set.
 */
export function LettersPanel({
  initialStatus = "idle",
  headingLevel = "h2",
  heading = letters.heading,
  id = "letters",
}: {
  initialStatus?: Status;
  headingLevel?: "h1" | "h2";
  heading?: string;
  id?: string;
}) {
  const [status, setStatus] = useState<Status>(initialStatus);
  const successRef = useRef<HTMLParagraphElement>(null);
  const H = headingLevel;
  const magnet = config.magnet;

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
  const msg = status === "invalid" ? letters.unspecced.invalid : status === "error" ? letters.unspecced.error : null;

  return (
    <section id={id} className="letters-wrap" aria-labelledby={`${id}-heading`}>
      <div className="vellum letters-panel">
        {magnet && !done && (
          <Link className="magnet" href="/free-tale/">
            <Image src={magnet.cover} alt={magnet.coverAlt} width={120} height={192} />
            <span>{magnet.offerLine}</span>
          </Link>
        )}
        <H id={`${id}-heading`} className="letters-heading">
          {heading}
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
            <p className="letters-copy">{letters.cadence}</p>
            <form
              className="letters-form"
              action="/api/letters/"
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
              {letters.smallPrint} <Link href="/privacy/">{letters.privacyLink}</Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
