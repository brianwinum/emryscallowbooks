"use client";

import { useEffect, useState } from "react";

/**
 * Back-to-top control. Appears once the reader is more than a screen down,
 * scrolls smoothly (instantly with reduced motion) and returns focus to the
 * top of the page. A plain #top link underneath, so it works without JS.
 */
export default function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("top")?.focus({ preventScroll: true });
    history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  return (
    <a
      href="#top"
      className="to-top"
      data-shown={shown ? "true" : "false"}
      aria-hidden={shown ? undefined : true}
      tabIndex={shown ? undefined : -1}
      onClick={onClick}
    >
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
        <path d="M3 10.5 8 5.5l5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      </svg>
      <span>Top</span>
    </a>
  );
}
