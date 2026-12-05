import Link from "next/link";
import Image from "next/image";
import { letters } from "@/content/pages";
import { config } from "@/content/config";
import { JoinForm } from "./JoinForm";
import type { JoinStatus } from "./useJoin";

/**
 * §5.2 — the one letters component, full treatment. Wrapped in its own band.
 * The giveaway slot renders only when the free tale exists (config.magnet).
 */
export function LettersBlock({
  id = "letters",
  headline = letters.headline,
  line,
  band = "a",
  headingLevel = "h2",
  initialStatus,
}: {
  id?: string;
  headline?: string;
  line?: string;
  band?: "a" | "b";
  headingLevel?: "h1" | "h2";
  initialStatus?: JoinStatus;
}) {
  const H = headingLevel;
  const m = config.magnet;
  return (
    <section id={id} className={`band band-${band}`} aria-labelledby={`${id}-h`}>
      <div className="container">
        <div className="letters-panel">
          {m && (
            <Link href="/free-tale/" className="giveaway">
              <Image src={m.cover} alt={m.coverAlt} width={200} height={320} />
            </Link>
          )}
          <div className="letters-body">
            <p className="eyebrow">{letters.eyebrow}</p>
            <H id={`${id}-h`} className="h-panel">
              {headline}
            </H>
            {line && <p className="italic-line">{line}</p>}
            {m && (
              <p className="tale-line">
                {m.offerLine}{" "}
                <Link className="tlink" href="/free-tale/">
                  {letters.taleLink}
                </Link>
              </p>
            )}
            <p className="letters-cadence">{letters.cadence}</p>
            <JoinForm id={id} initialStatus={initialStatus} />
            <p className="small-print">
              {letters.smallPrint} <Link href="/privacy/">{letters.privacyLink}</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
