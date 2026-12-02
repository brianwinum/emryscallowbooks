/**
 * PLACEHOLDER MARKS. The mound-and-door imprint seal and the iron ring are
 * CSS stand-ins from the mockup. Final marks must be engraved/painted
 * artwork (spec §1) — replace these with the supplied art, same sizes.
 */
export function Seal({ size = 46, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`seal ${className}`} style={{ ["--s" as string]: `${size}px` }} aria-hidden="true">
      <span className="seal-mound">
        <span className="seal-door" />
      </span>
    </span>
  );
}

export function Ring({ size = 54 }: { size?: number }) {
  return <span className="ring" style={{ ["--s" as string]: `${size}px` }} aria-hidden="true" />;
}
