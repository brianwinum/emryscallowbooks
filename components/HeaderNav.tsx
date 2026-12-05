"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/pages";

type Item = { href: string; label: string };

/**
 * Desktop: BOOKS ▾ dropdown (All Books, rule, announced series) — click to
 * open, Escape/outside click or pointer-leave to close, arrow keys move
 * through items. Mobile (≤760): MENU/CLOSE button opening a full-width panel
 * with BOOKS expanded by default. Without JavaScript the BOOKS trigger is a
 * plain link to /books/ and the mobile menu falls back to a <details> panel.
 */
export function HeaderNav({ current, series }: { current?: string; series: Item[] }) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [booksOpen, setBooksOpen] = useState(true);
  const wrap = useRef<HTMLLIElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMenu(false);
        trigger.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      if (open && wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open, menu]);

  function onPanelKey(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>("a"));
    const i = items.indexOf(document.activeElement as HTMLAnchorElement);
    const next = e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
    items[next]?.focus();
  }

  const items: Item[] = [{ href: "/books/", label: nav.allBooks }, ...series];
  const cur = (k: string) => (current === k ? "page" : undefined);

  return (
    <>
      <nav className="nav-desktop" aria-label="Main">
        <ul>
          <li ref={wrap} className="has-drop" onMouseLeave={() => setOpen(false)}>
            <a
              ref={trigger}
              href="/books/"
              className={current === "books" ? "is-current" : undefined}
              aria-haspopup="true"
              aria-expanded={open}
              aria-controls="books-drop"
              onClick={(e) => {
                e.preventDefault();
                setOpen((o) => !o);
              }}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "ArrowDown") {
                  e.preventDefault();
                  setOpen(true);
                  requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>("#books-drop a")?.focus());
                }
              }}
            >
              {nav.books} <span aria-hidden="true">▾</span>
            </a>
            <div id="books-drop" className="drop" hidden={!open} onKeyDown={onPanelKey}>
              {items.map((it, i) => (
                <span key={it.href}>
                  {i === 1 && <hr />}
                  <Link href={it.href} onClick={() => setOpen(false)}>
                    {it.label}
                  </Link>
                </span>
              ))}
            </div>
          </li>
          <li>
            <Link href="/blog/" aria-current={cur("blog")}>
              {nav.blog}
            </Link>
          </li>
          <li>
            <Link href="/podcast/" aria-current={cur("podcast")}>
              {nav.podcast}
            </Link>
          </li>
          <li>
            <Link href="/about/" aria-current={cur("about")}>
              {nav.about}
            </Link>
          </li>
        </ul>
        <Link href="/letters/" className="btn btn-ghost btn-sm" aria-current={cur("letters")}>
          {nav.letters}
        </Link>
      </nav>

      <button type="button" className="menu-btn" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((m) => !m)}>
        {menu ? nav.close : nav.menu}
      </button>
      <div id="mobile-menu" className="mobile-menu" hidden={!menu}>
        <button type="button" className="mm-row mm-books" aria-expanded={booksOpen} onClick={() => setBooksOpen((b) => !b)}>
          <span>{nav.books}</span>
          <span aria-hidden="true">{booksOpen ? "▴" : "▾"}</span>
        </button>
        {booksOpen && (
          <div className="mm-sub">
            {items.map((it, i) => (
              <span key={it.href}>
                {i === 1 && <hr />}
                <Link href={it.href} className={i === 0 ? "mm-all" : undefined} onClick={() => setMenu(false)}>
                  {it.label}
                </Link>
              </span>
            ))}
          </div>
        )}
        <Link className="mm-row" href="/blog/" onClick={() => setMenu(false)}>
          {nav.blog}
        </Link>
        <Link className="mm-row" href="/podcast/" onClick={() => setMenu(false)}>
          {nav.podcast}
        </Link>
        <Link className="mm-row" href="/about/" onClick={() => setMenu(false)}>
          {nav.about}
        </Link>
        <Link className="btn btn-ghost mm-letters" href="/letters/" onClick={() => setMenu(false)}>
          {nav.letters}
        </Link>
      </div>
    </>
  );
}
