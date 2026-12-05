import { ArtSlot } from "./ArtSlot";

/**
 * The seal (raven on the dolmen, stone ring) and the series marks: painted
 * squares cropped to their circle (public/art/). Decorative wherever they
 * appear beside the name, so alt is empty.
 */
export const SEAL = { slot: "seal", src: "/art/seal-stone.jpg" as string | null, alt: "" };

export function Seal({ size, label, className = "" }: { size: number; label?: string; className?: string }) {
  return (
    <span className={`mark ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <ArtSlot art={SEAL} round sizes={`${size}px`} label={label} />
    </span>
  );
}

/** Below 60px the mark uses its close crop (`srcSmall`, the knot on the signet face), which stays legible tiny. */
export function SeriesMark({ art, size }: { art: { slot: string; src: string | null; srcSmall?: string | null; alt: string }; size: number }) {
  const src = size < 60 && art.srcSmall ? art.srcSmall : art.src;
  return (
    <span className="mark" style={{ width: size, height: size }} aria-hidden="true">
      <ArtSlot art={{ ...art, src, alt: "" }} round sizes={`${size}px`}  />
    </span>
  );
}
