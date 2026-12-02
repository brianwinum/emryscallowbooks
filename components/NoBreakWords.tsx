import { Fragment } from "react";

/** Wraps each word in a nowrap span so lines break only at spaces — never at a hyphen ("RUNE-BOUND"). */
export function NoBreakWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span style={{ whiteSpace: "nowrap" }}>{w}</span>
        </Fragment>
      ))}
    </>
  );
}
