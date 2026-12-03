import Link from "next/link";
import { Seal } from "./Marks";
import { featuredBook, bookPath } from "@/content/catalogue";

/** §3.1 — seal at left (home), carved-capital nav. No social icons. */
export type NavKey = "book" | "blog" | "podcast" | "about" | "letters";

export function SiteHeader({ current }: { current?: NavKey }) {
  const NAV: { key: NavKey; href: string; label: string }[] = [
    { key: "book", href: bookPath(featuredBook()), label: "THE BOOK" },
    { key: "blog", href: "/blog/", label: "BLOG" },
    { key: "podcast", href: "/podcast/", label: "PODCAST" },
    { key: "about", href: "/about/", label: "ABOUT" },
    { key: "letters", href: "/letters/", label: "LETTERS" },
  ];
  return (
    <header className="site-header">
      <Link href="/" className="home-mark" aria-label="Emrys Callow — home">
        <Seal size={46} className="seal-header" />
      </Link>
      <nav aria-label="Main">
        <ul>
          {NAV.map((n) => (
            <li key={n.key}>
              <Link href={n.href} aria-current={current === n.key ? "page" : undefined}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
