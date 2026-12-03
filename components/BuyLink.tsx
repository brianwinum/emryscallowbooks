import { amazonHref, type Book } from "@/content/catalogue";
import { bookPage } from "@/content/pages";

/**
 * Amazon link derived from the ASIN (§5). With no ASIN it renders the word
 * "Forthcoming" as a stamp — never a dead button or href="#".
 */
export function BuyLink({ book, className, children }: { book: Book; className?: string; children: React.ReactNode }) {
  const href = amazonHref(book);
  if (!href) {
    return (
      <span className={`forthcoming ${className?.includes("btn") ? "forthcoming-btn" : ""}`} data-asin-link="pending">
        {bookPage.forthcoming}
      </span>
    );
  }
  return (
    <a className={className} href={href} rel="noopener" target="_blank" data-asin-link="live">
      {children}
    </a>
  );
}
