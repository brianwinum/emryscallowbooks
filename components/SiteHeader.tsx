import Link from "next/link";
import { Seal } from "./Marks";
import { HeaderNav } from "./HeaderNav";
import { announcedSeries, seriesPath } from "@/content/catalogue";

/** §5.1 — seal + wordmark (home), BOOKS ▾ · BLOG · PODCAST · ABOUT, LETTERS button. No titles in the top-level nav. */
export type NavKey = "books" | "blog" | "podcast" | "about" | "letters";

export function SiteHeader({ current }: { current?: NavKey }) {
  const seriesLinks = announcedSeries().map((s) => ({ href: seriesPath(s), label: s.name }));
  return (
    <header className="site-header">
      <div className="container header-row">
        <Link href="/" className="wordmark" aria-label="Emrys Callow — home">
          <Seal size={34} />
          <span>EMRYS CALLOW</span>
        </Link>
        <HeaderNav current={current} series={seriesLinks} />
      </div>
    </header>
  );
}
