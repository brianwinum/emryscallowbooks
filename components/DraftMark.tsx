import { SHOW_DRAFT_MARKERS } from "@/content/config";

/** Visible review flag on non-production builds only (never on production). */
export function DraftMark({ children }: { children: React.ReactNode }) {
  if (!SHOW_DRAFT_MARKERS) return null;
  return (
    <span className="draft-mark" role="note">
      {children}
    </span>
  );
}
