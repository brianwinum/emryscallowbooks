import { PRESS_URL, promiseLine } from "@/content/config";
import { formatDate } from "@/content/pages";

/** §3.4/§3.5 — page-bottom strip on content pages, each with its own stamped date. */
export function PageStrip({ updated }: { updated: string }) {
  return (
    <p className="page-strip">
      <a href={PRESS_URL} rel="noopener">Published by Black Barrow Press</a>
      <span aria-hidden="true"> · </span>
      <em>{promiseLine()}</em>
      <span aria-hidden="true"> · </span>
      <span>
        Last updated <time dateTime={updated}>{formatDate(updated)}</time>
      </span>
    </p>
  );
}
