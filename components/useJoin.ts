"use client";

import { useState } from "react";

export type JoinStatus = "idle" | "submitting" | "success" | "invalid" | "error";

/** Shared submit logic for every letters form. Native POST works without JS (/api/letters/ → 303). */
export function useJoin(initial: JoinStatus = "idle") {
  const [status, setStatus] = useState<JoinStatus>(initial);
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
  const reset = () => (status === "invalid" || status === "error") && setStatus("idle");
  return { status, onSubmit, reset };
}
