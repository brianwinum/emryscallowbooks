import { SiteHeader, type NavKey } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { PageStrip } from "./PageStrip";

/** Standard content page: header, main, stamped strip, footer. */
export function Shell({
  current,
  updated,
  className = "",
  children,
}: {
  current?: NavKey;
  updated?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader current={current} />
      <main id="main" className={`page-top ${className}`}>
        {children}
      </main>
      {updated && <PageStrip updated={updated} />}
      <SiteFooter />
    </>
  );
}
