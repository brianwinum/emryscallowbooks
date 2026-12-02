import Link from "next/link";
import { Seal } from "./Marks";

const NAV = [
  { href: "/the-night-charter", label: "THE BOOK" },
  { href: "/about", label: "ABOUT" },
  { href: "/letters", label: "LETTERS" },
];

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header">
      <Link href="/" className="home-mark" aria-label="Emrys Callow — home">
        <Seal size={46} className="seal-header" />
      </Link>
      <nav aria-label="Main">
        <ul>
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} aria-current={current === n.href ? "page" : undefined}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
