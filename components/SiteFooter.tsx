import Link from "next/link";
import { Seal } from "./Marks";
import { JoinForm } from "./JoinForm";
import { config, PRESS_URL } from "@/content/config";
import { footer, letters, bio } from "@/content/pages";
import { announcedSeries, booksInSeries, bookPath, seriesPath } from "@/content/catalogue";

/**
 * §5.3 — the persistent layer, identical on every page: about column, link
 * groups (series and book lines from the data), compact letters, social row
 * (coming-soon state until handles are claimed), legal row. No postal address.
 */
export function SiteFooter() {
  const ss = announcedSeries();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="f-about">
            <Seal size={48} />
            <p>{bio}</p>
            <Link className="tlink" href="/about/">
              {footer.more}
            </Link>
            <a className="f-press" href={PRESS_URL} rel="noopener">
              {footer.published}
            </a>
          </div>
          <nav className="f-links" aria-label="Site">
            <div>
              <h2>{footer.columns.books}</h2>
              <ul>
                <li><Link href="/books/">{footer.booksInOrder}</Link></li>
                {ss.flatMap((s) => [
                  ...booksInSeries(s).filter((b) => b.published).map((b) => (
                    <li key={b.slug}><Link href={bookPath(b)}>{b.title}</Link></li>
                  )),
                  <li key={s.slug}><Link href={seriesPath(s)}>{s.name}</Link></li>,
                ])}
                <li><Link href="/content-notes/">{footer.contentNotes}</Link></li>
              </ul>
            </div>
            <div>
              <h2>{footer.columns.house}</h2>
              <ul>
                <li><Link href="/about/">{footer.about}</Link></li>
                <li><Link href="/contact/">{footer.contact}</Link></li>
                <li><Link href="/editorial-policy/">{footer.editorial}</Link></li>
                <li><a href={PRESS_URL} rel="noopener">{footer.rights}</a></li>
              </ul>
            </div>
            <div>
              <h2>{footer.columns.engines}</h2>
              <ul>
                <li><Link href="/blog/">{footer.daybook}</Link></li>
                <li><Link href="/podcast/">{footer.ledger}</Link></li>
                <li><Link href="/letters/">{footer.letters}</Link></li>
              </ul>
            </div>
          </nav>
          <div className="f-letters">
            <h2>{letters.headline}</h2>
            {config.magnet && (
              <p className="tale-line">
                {config.magnet.offerLine} <Link href="/free-tale/">{letters.taleLink}</Link>
              </p>
            )}
            <JoinForm id="footer-letters" stacked />
            <p className="f-cadence">{letters.compactCadence}</p>
          </div>
        </div>
        <p className="f-social">
          {config.social.map((s) =>
            s.href ? (
              <a key={s.label} href={s.href} rel="noopener me">
                {s.label.toUpperCase()}
              </a>
            ) : (
              <span key={s.label}>{s.label.toUpperCase()}</span>
            ),
          )}
          {config.social.some((s) => !s.href) && <em>{footer.socialPending}</em>}
        </p>
        <p className="f-legal">
          <span>{footer.copyright}</span>
          <span aria-hidden="true">·</span>
          <Link href="/privacy/">Privacy</Link>
          <span aria-hidden="true">·</span>
          <Link href="/terms/">Terms</Link>
          <span aria-hidden="true">·</span>
          <Link href="/accessibility/">Accessibility</Link>
        </p>
      </div>
    </footer>
  );
}
