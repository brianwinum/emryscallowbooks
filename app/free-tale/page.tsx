import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, Band } from "@/components/Shell";
import { Cover } from "@/components/Cover";
import { LettersBlock } from "@/components/LettersBlock";
import { config } from "@/content/config";
import { freeTale, letters, booksIndex } from "@/content/pages";
import { featuredBook, bookPath } from "@/content/catalogue";
import { pageMeta } from "@/lib/seo";

/** §10 — template built now; the route 404s until the free tale exists (config.magnet). */
export async function generateMetadata(): Promise<Metadata> {
  if (!config.magnet) return { title: "Not found", robots: { index: false } };
  return pageMeta({ title: freeTale.title, description: config.magnet.offerLine, path: "/free-tale/", og: "seal" });
}

export default function FreeTale() {
  const m = config.magnet;
  if (!m) notFound();
  const book = featuredBook();
  return (
    <Shell>
      <Band pad="head" labelledBy="tale-h">
        <div className="book-top">
          <Image src={m.cover} alt={m.coverAlt} width={1600} height={2560} sizes="(max-width: 760px) 240px, 380px" priority />
          <div>
            <p className="eyebrow">{freeTale.eyebrow}</p>
            <h1 id="tale-h" className="h1">
              {m.headline}
            </h1>
            <p className="book-hook">{m.offerLine}</p>
            <a className="btn btn-primary" href="#letters">
              {letters.submit}
            </a>
          </div>
        </div>
      </Band>
      <Band b="b" label={freeTale.taleEyebrow}>
        <div className="two-col">
          <div>
            <p className="eyebrow">{freeTale.taleEyebrow}</p>
            {m.hook.map((p) => (
              <p key={p.slice(0, 24)} className="body" style={{ marginBottom: 16 }}>
                {p}
              </p>
            ))}
          </div>
          <div>
            <p className="eyebrow">{freeTale.insideEyebrow}</p>
            <ul className="ruled-list">
              {freeTale.inside.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Band>
      <Band label={freeTale.nextEyebrow}>
        <p className="eyebrow">{freeTale.nextEyebrow}</p>
        <ol className="ruled-list">
          {freeTale.steps.map((s, i) => (
            <li key={s.title}>
              <strong>
                {i + 1}. {s.title}
              </strong>{" "}
              — {s.text || letters.cadence}
            </li>
          ))}
        </ol>
        <p className="small-print" style={{ marginTop: 20 }}>
          {freeTale.privacy} <Link href="/privacy/">{letters.privacyLink}</Link>
        </p>
      </Band>
      <LettersBlock band="b" />
      {book && (
        <Band label={freeTale.crossEyebrow}>
          <div className="latest-grid" style={{ marginTop: 0 }}>
            <Cover book={book} sizes="200px" />
            <div>
              <p className="eyebrow">{freeTale.crossEyebrow}</p>
              <h2 className="h-title">{book.displayTitle}</h2>
              <p className="italic-line" style={{ margin: "12px 0 20px" }}>
                {book.hook}
              </p>
              <Link className="tlink" href={bookPath(book)}>
                {booksIndex.aboutBook}
              </Link>
            </div>
          </div>
        </Band>
      )}
    </Shell>
  );
}
