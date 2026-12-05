import { ArtSlot } from "./ArtSlot";

/**
 * PLACEHOLDER MARKS. The mound-and-door seal (engraved/wax rendering) and the
 * series marks are art slots awaiting the painted files (v3 §2, DESIGN-SPEC §4).
 */
export const SEAL = { slot: "seal", src: null as string | null, alt: "" };

export function Seal({ size, label, className = "" }: { size: number; label?: string; className?: string }) {
  return (
    <span className={`mark ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <ArtSlot art={SEAL} round sizes={`${size}px`} label={label ?? (size >= 90 ? "SEAL" : undefined)} />
    </span>
  );
}

export function SeriesMark({ art, size }: { art: { slot: string; src: string | null; alt: string }; size: number }) {
  return (
    <span className="mark" style={{ width: size, height: size }} aria-hidden="true">
      <ArtSlot art={{ ...art, alt: "" }} round sizes={`${size}px`} label={size >= 60 ? "SERIES MARK" : undefined} />
    </span>
  );
}
