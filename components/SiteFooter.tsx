import Link from "next/link";

/** © line + legal links only. No social icons (handles unclaimed), no postal address (undecided). */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="copy">© 2026 Black Barrow Press</span>
      <nav aria-label="Legal">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </nav>
    </footer>
  );
}
