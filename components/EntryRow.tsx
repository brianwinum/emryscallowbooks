import Link from "next/link";
import { type DaybookEntry, stamps, entryPath, hasPage } from "@/content/daybook";
import { daybookIndex, formatDate } from "@/content/pages";
import { DraftMark, Slot } from "./DraftMark";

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
        {e.status === "draft" && <DraftMark>Draft · awaiting owner approval (§20)</DraftMark>}
        {e.status === "pending" && <DraftMark>Awaiting approval · text not yet supplied · no entry page</DraftMark>}
      </div>
      <div className="row-aside">
        <span>{e.readingTime}</span>
        <span>
          {daybookIndex.updated} {e.updated ? <time dateTime={e.updated}>{formatDate(e.updated)}</time> : <Slot>[date]</Slot>}
        </span>
      </div>
    </li>
  );
}
