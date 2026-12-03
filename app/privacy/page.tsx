import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/content/legal";
import { pageMeta } from "@/lib/seo";

// DRAFT — see content/legal.ts (LAUNCH BLOCKER 5)
export const metadata: Metadata = pageMeta({ title: privacy.title, description: privacy.intro, path: "/privacy/", og: "seal" });

export default function PrivacyPage() {
  return <LegalPage doc={privacy} />;
}
