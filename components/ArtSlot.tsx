import Image from "next/image";

export type Art = { slot: string; src: string | null; alt: string };

/**
 * A named slot for painted art (v3 DESIGN-SPEC § Art slots). Until the
 * painting is supplied it renders the mockup's placeholder — diagonal stripes
 * with a monospace label naming the slot — so the gap is unmistakable.
 * When `src` is set the painting is served through next/image (responsive,
 * AVIF/WebP, lazy unless `priority`). No text is ever baked into art.
 */
export function ArtSlot({
  art,
  label,
  sizes,
  priority = false,
  className = "",
  round = false,
  position = "center",
}: {
  art: Art;
  label?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  round?: boolean;
  /** CSS object-position for the crop (focal point). */
  position?: string;
}) {
  const cls = `art ${round ? "art-round" : ""} ${className}`;
  if (art.src) {
    return (
      <div className={cls} data-art-slot={art.slot}>
        <Image src={art.src} alt={art.alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover", objectPosition: position }} />
      </div>
    );
  }
  return (
    <div className={`${cls} ph`} data-art-slot={art.slot} data-art-pending="true" role={art.alt ? "img" : undefined} aria-label={art.alt || undefined} aria-hidden={art.alt ? undefined : true}>
      {label && (
        <span className="ph-label" aria-hidden="true">
          {label}
        </span>
      )}
    </div>
  );
}
