"use client";

import { useEffect, useRef } from "react";
import { letters } from "@/content/pages";
import { useJoin, type JoinStatus } from "./useJoin";

/**
 * The email row used by every letters variant (§5.2). Success replaces the
 * row in place with the exact success line. Without JS the native POST lands
 * on /letters/?status=joined, which renders the success state.
 */
export function JoinForm({ id, initialStatus = "idle", stacked = false  }: { id: string; initialStatus?: JoinStatus; stacked?: boolean }) {
  const { status, onSubmit, reset } = useJoin(initialStatus);
  const ok = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (status === "success" && initialStatus !== "success") ok.current?.focus();
  }, [status, initialStatus]);

  if (status === "success") {
    return (
      <p ref={ok} tabIndex={-1} role="status" className="join-success">
        {letters.success}
      </p>
    );
  }
  const msg = status === "invalid" ? letters.unspecced.invalid : status === "error" ? letters.unspecced.error : "";
  return (
    <>
      <form className={`join-row ${stacked ? "join-stacked" : ""}`} action="/api/letters/" method="post" onSubmit={onSubmit} noValidate>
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
          className="field"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder={letters.placeholder}
          aria-invalid={status === "invalid" || undefined}
          aria-describedby={msg ? `${id}-msg` : undefined}
          onChange={reset}
        />
        <button type="submit" className="btn btn-primary" disabled={status === "submitting"} aria-busy={status === "submitting"}>
          {status === "submitting" ? letters.unspecced.submitting : letters.submit}
        </button>
      </form>
      <p id={`${id}-msg`} className="form-msg" role="alert">
        {msg}
      </p>
    </>
  );
}
