import { Fragment, type ReactNode } from "react";

/**
 * Renders copy strings that carry minimal inline markup:
 * **bold** and *italic*. Keeps copy files verbatim-comparable with the
 * source documents (which use the same Markdown emphasis).
 */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(<Fragment key={k++}>{text.slice(last, m.index)}</Fragment>);
    if (m[1] !== undefined) out.push(<strong key={k++}>{m[1]}</strong>);
    else out.push(<em key={k++}>{m[2]}</em>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(<Fragment key={k++}>{text.slice(last)}</Fragment>);
  return <>{out}</>;
}

/** Plain-text form of a Rich string (for metadata and aria). */
export function plain(text: string) {
  return text.replace(/\*\*(.+?)\*\*|\*(.+?)\*/g, (_, b, i) => b ?? i);
}
