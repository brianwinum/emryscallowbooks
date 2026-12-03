import Link from "next/link";
import { type DaybookEntry, stamps, entryPath, numberStamp } from "@/content/daybook";
import { formatDate } from "@/content/pages";

/** A Daybook ledger line: number, date, category stamp, title, standfirst, hairline. Text-led, no thumbnails. */
export function EntryLine({ e, headingLevel = "h2" }: { e: DaybookEntry; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <li className="entry">
      <p className="stamp entry-stamps">
        <span>{numberStamp(e.number)}</span>
        {e.date && (
          <>
            <span aria-hidden="true"> · </span>
            <time dateTime={e.date}>{formatDate(e.date).toUpperCase()}</time>
          </>
        )}
        <span aria-hidden="true"> · </span>
        <Link href={`/blog/category/${e.stamp}/`}>{stamps[e.stamp].label}</Link>
      </p>
      <H className="entry-title">
        <Link href={entryPath(e)}>{e.title}</Link>
      </H>
      <p className="entry-standfirst">{e.standfirst}</p>
    </li>
  );
}
