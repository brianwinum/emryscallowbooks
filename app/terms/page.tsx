import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/content/legal";
import { pageMeta } from "@/lib/seo";

// DRAFT — see content/legal.ts (LAUNCH BLOCKER 5)
export const metadata: Metadata = pageMeta({ title: terms.title, description: terms.intro, path: "/terms/", og: "seal" });

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
