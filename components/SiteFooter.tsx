import Link from "next/link";
import { Seal } from "./Marks";
import { config, promiseLine, PRESS_URL } from "@/content/config";
import { footer } from "@/content/pages";
import { books, series, bookPath, seriesPath } from "@/content/catalogue";

/**
 * §3.4 — the footer system, identical on every page.
 * Social row renders only once handles are claimed (config.social);
 * no postal address (undecided).
 */
export function SiteFooter() {
  const book = books[0];
  const s = series[0];
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Seal size={58} />
        <a href={PRESS_URL} rel="noopener">
          {footer.published}
        </a>
      </div>
      <nav className="footer-cols" aria-label="Site">
        <div>
          <h2>{footer.columns.books}</h2>
          <ul>
            <li><Link href={bookPath(book)}>{book.title}</Link></li>
            <li><Link href={seriesPath(s)}>{s.name}</Link></li>
            <li><Link href="/books/">Books in Order</Link></li>
            <li><Link href="/content-notes/">Content Notes</Link></li>
          </ul>
        </div>
        <div>
          <h2>{footer.columns.house}</h2>
          <ul>
            <li><Link href="/about/">About</Link></li>
            <li><Link href="/contact/">Contact</Link></li>
            <li><Link href="/editorial-policy/">Editorial Policy</Link></li>
            <li><a href={PRESS_URL} rel="noopener">Rights ↗</a></li>
          </ul>
        </div>
        <div>
          <h2>{footer.columns.engines}</h2>
          <ul>
            <li><Link href="/blog/">The Daybook</Link></li>
            <li><Link href="/podcast/">The Black Ledger</Link></li>
            <li><Link href="/letters/">Letters</Link></li>
          </ul>
        </div>
      </nav>
      <p className="footer-promise"><em>{promiseLine()}</em></p>
      {config.social.length > 0 && (
        <ul className="footer-social">
          {config.social.map((l) => (
            <li key={l.href}><a href={l.href} rel="noopener me">{l.label}</a></li>
          ))}
        </ul>
      )}
      <p className="footer-bottom">
        <span>{footer.copyright}</span>
        <span aria-hidden="true"> · </span>
        <Link href="/privacy/">Privacy</Link>
        <span aria-hidden="true"> · </span>
        <Link href="/terms/">Terms</Link>
        <span aria-hidden="true"> · </span>
        <Link href="/accessibility/">Accessibility</Link>
      </p>
    </footer>
  );
}
