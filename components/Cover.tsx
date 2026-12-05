import Image from "next/image";
import type { Book } from "@/content/catalogue";

/**
 * Cover slot (1600×2560, 5:8). Placeholder until the owner's final render is
 * verified (LAUNCH BLOCKER 4). Text is never baked into the image.
 */
export function Cover({ book, sizes, priority = false, label = true, className = "" }: { book: Book; sizes: string; priority?: boolean; label?: boolean; className?: string }) {
  const c = book.cover;
  if (c.src) {
    return (
      <div className={`cover ${className}`} data-art-slot={c.slot}>
        <Image src={c.src} alt={c.alt} width={c.width} height={c.height} sizes={sizes} priority={priority} />
      </div>
    );
  }
  return (
    <div className={`cover ph ${className}`} data-art-slot={c.slot} data-art-pending="true" role="img" aria-label={c.alt}>
      {label && (
        <span className="ph-label" aria-hidden="true">
          COVER
          <br />
          {book.title} · 1600×2560
        </span>
      )}
    </div>
  );
}
