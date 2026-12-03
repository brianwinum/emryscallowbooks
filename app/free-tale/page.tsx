import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { LettersPanel } from "@/components/LettersPanel";
import { config } from "@/content/config";
import { letters } from "@/content/pages";
import { featuredBook, bookPath } from "@/content/catalogue";
import { pageMeta } from "@/lib/seo";

/**
 * §7.8 — lead-magnet landing. TEMPLATE: the route does not ship until the
 * tale exists (config.magnet). The tale's hook paragraphs and "What's
 * inside" copy are supplied when the tale is written; the structure is here.
 */
export function generateMetadata(): Metadata {
  if (!config.magnet) return { robots: { index: false } };
  return pageMeta({ title: config.magnet.title, description: config.magnet.offerLine, path: "/free-tale/", og: "seal" });
}

export default function FreeTale() {
  const m = config.magnet;
  if (!m) notFound();
  const book = featuredBook();
  return (
    <Shell current="letters">
      <header className="page-head magnet-head">
        <Image src={m.cover} alt={m.coverAlt} width={240} height={384} />
        <h1>{m.title}</h1>
        <p className="page-line">{m.offerLine}</p>
      </header>
      {/* What happens next — confirm → the tale arrives → then the letters (canonical cadence). */}
      <section className="prose-panel vellum">
        <p>{letters.cadence}</p>
      </section>
      <LettersPanel id="letters" />
      <p className="letters-offer">
        <Link className="text-link" href={bookPath(book)}>{book.title}</Link>
      </p>
    </Shell>
  );
}
