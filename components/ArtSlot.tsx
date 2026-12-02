import Image from "next/image";

type Art = { slot: string; src: string | null; alt: string };

/**
 * A named slot for painted art. Until the final painting is supplied the slot
 * renders the mockup's placeholder treatment (decorative, hidden from
 * assistive tech). When `src` is set, the painting is served through
 * next/image: responsive sizes, AVIF/WebP, lazy below the fold, `priority`
 * for the hero. Final paintings drop in without layout change.
 */
export function ArtSlot({
  art,
  sizes,
  priority = false,
  className = "",
}: {
  art: Art;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (art.src) {
    return (
      <div className={`art ${className}`} data-art-slot={art.slot}>
        <Image src={art.src} alt={art.alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
      </div>
    );
  }
  return <div className={`art art-placeholder ${className}`} data-art-slot={art.slot} data-art-pending="true" aria-hidden="true" />;
}
