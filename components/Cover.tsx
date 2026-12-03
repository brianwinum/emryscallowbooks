import Image from "next/image";
import type { Book } from "@/content/catalogue";

/**
 * Cover slot (1600×2560, aspect 5/8). PLACEHOLDER in register until the
 * owner's final art arrives and is verified (LAUNCH BLOCKER 4). The
 * placeholder's title and author are live text, never baked into an image.
 */
export function Cover({ book, sizes, priority = false, className = "" }: { book: Book; sizes: string; priority?: boolean; className?: string }) {
  const c = book.cover;
  if (c.src) {
    return (
      <div className={`cover ${className}`} data-art-slot={c.slot}>
        <Image src={c.src} alt={c.alt} width={c.width} height={c.height} sizes={sizes} priority={priority} />
      </div>
    );
  }
  return (
    <div className={`cover cover-placeholder ${className}`} data-art-slot={c.slot} data-art-pending="true" role="img" aria-label={c.alt}>
      <span className="cover-title" aria-hidden="true">{book.displayTitle}</span>
      <span className="cover-author" aria-hidden="true">EMRYS CALLOW</span>
    </div>
  );
}
