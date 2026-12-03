import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { accessibility } from "@/content/legal";
import { pageMeta } from "@/lib/seo";

// DRAFT — see content/legal.ts (LAUNCH BLOCKER 5)
export const metadata: Metadata = pageMeta({ title: accessibility.title, description: accessibility.intro, path: "/accessibility/", og: "seal" });

export default function AccessibilityPage() {
  return <LegalPage doc={accessibility} />;
}
