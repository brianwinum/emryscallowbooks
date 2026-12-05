import Link from "next/link";
import { type DaybookEntry, stamps, entryPath, hasPage } from "@/content/daybook";
import { daybookIndex, formatDate } from "@/content/pages";

/** Daybook archive row: ENTRY Nº + stamp · title + standfirst · reading time + updated. */
export function EntryRow({ e }: { e: DaybookEntry }) {
  return (
    <li className="row">
      <div className="row-meta">
        <span className="label">
          {daybookIndex.entryLabel} Nº {e.number}
        </span>
        <Link className="stamp" href={`/blog/category/${e.stamp}/`}>
          {stamps[e.stamp].label}
        </Link>
      </div>
      <div className="row-main">
        <h2 className="h-list">{hasPage(e) ? <Link href={entryPath(e)}>{e.title}</Link> : e.title}</h2>
        <p className="body">{e.standfirst}</p>
      </div>
      <div className="row-aside">
        <span>{e.readingTime}</span>
        {e.updated && (
          <span>
            {daybookIndex.updated} <time dateTime={e.updated}>{formatDate(e.updated)}</time>
          </span>
        )}
      </div>
    </li>
  );
}
