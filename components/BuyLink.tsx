import { amazonHref, type Book } from "@/content/catalogue";
import { bookPage } from "@/content/pages";

/**
 * Buy element derived from the ASIN (§4). Empty ASIN → the dashed
 * FORTHCOMING stamp in place of the button — never a dead link.
 */
export function BuyLink({ book, variant = "button", children }: { book: Book; variant?: "button" | "link"; children: React.ReactNode }) {
  const href = amazonHref(book);
  if (!href) {
    return (
      <span className="stamp stamp-forthcoming" data-asin-link="pending">
        {bookPage.forthcoming}
      </span>
    );
  }
  return (
    <a className={variant === "button" ? "btn btn-primary" : "tlink"} href={href} rel="noopener" target="_blank" data-asin-link="live">
      {children}
    </a>
  );
}
