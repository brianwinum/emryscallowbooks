import { SHOW_DRAFT_MARKERS } from "@/content/config";

/** Review annotation (the mockups' dashed yellow chip). Pre-launch builds only; never on the live site. */
export function DraftMark({ children }: { children: React.ReactNode }) {
  if (!SHOW_DRAFT_MARKERS) return null;
  return (
    <span className="draft-mark" role="note">
      {children}
    </span>
  );
}

/** A "[date]"-style empty slot, visible only pre-launch. */
export function Slot({ children }: { children: React.ReactNode }) {
  if (!SHOW_DRAFT_MARKERS) return null;
  return <span className="slot">{children}</span>;
}
