import { SiteHeader, type NavKey } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { PageStrip } from "./PageStrip";

/** Header, main (bands), optional stamped strip, footer. */
export function Shell({ current, updated, children }: { current?: NavKey; updated?: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader current={current} />
      <main id="main">{children}</main>
      {updated && <PageStrip updated={updated} />}
      <SiteFooter />
    </>
  );
}

/** A section band. A = ground, B = ground-warm (alternate down the page). */
export function Band({
  b = "a",
  pad = "std",
  id,
  className = "",
  label,
  labelledBy,
  children,
}: {
  b?: "a" | "b";
  pad?: "std" | "head" | "compact" | "tight";
  id?: string;
  className?: string;
  label?: string;
  labelledBy?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`band band-${b} pad-${pad} ${className}`} aria-label={label} aria-labelledby={labelledBy}>
      <div className="container">{children}</div>
    </section>
  );
}

/** Eyebrow + heading, optional link at right (stacks on mobile). */
export function SectionHead({ eyebrow, title, id, link, as: H = "h2" }: { eyebrow: string; title?: string; id?: string; link?: React.ReactNode; as?: "h1" | "h2" }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        {title && (
          <H id={id} className={H === "h1" ? "h1" : "h2"}>
            {title}
          </H>
        )}
      </div>
      {link}
    </div>
  );
}
