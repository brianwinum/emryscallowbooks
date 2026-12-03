import Link from "next/link";

/** One-line letters offer for long pages that don't carry the full component (§3.5: no dead ends). */
export function LettersOffer({ text = "Letters from Black Barrow" }: { text?: string }) {
  return (
    <p className="letters-offer">
      <Link className="text-link" href="/letters/">{text}</Link>
    </p>
  );
}
