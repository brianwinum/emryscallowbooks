/**
 * PLACEHOLDER MARKS. The mound-and-door imprint seal and the Rune-Bound knot
 * mark are CSS stand-ins. Final marks must be engraved/wax artwork, never
 * flat geometry (§2) — replace these with the supplied art, same sizes.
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

/** Rune-Bound knot mark (engraved style). PLACEHOLDER: iron ring stand-in. */
export function Knot({ size = 54 }: { size?: number }) {
  return <span className="ring knot" data-mark="knot-pending" style={{ ["--s" as string]: `${size}px` }} aria-hidden="true" />;
}
