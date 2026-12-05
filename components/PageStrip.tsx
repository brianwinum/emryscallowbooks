import { PRESS_URL } from "@/content/config";
import { footer, formatDate } from "@/content/pages";

/** §5.3 — "Published by Black Barrow Press · Last updated [date]", each page with its own stamped date. */
export function PageStrip({ updated }: { updated: string }) {
  return (
    <div className="page-strip">
      <p className="container">
        <a href={PRESS_URL} rel="noopener">
          {footer.strip}
        </a>
        <span aria-hidden="true"> · </span>
        Last updated <time dateTime={updated}>{formatDate(updated)}</time>
      </p>
    </div>
  );
}
