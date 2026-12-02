import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/content/legal";
import { canonical } from "@/lib/seo";

// DRAFT — see content/legal.ts
export const metadata: Metadata = { title: privacy.title, alternates: canonical("/privacy") };

export default function PrivacyPage() {
  return <LegalPage title={privacy.title} intro={privacy.intro} sections={privacy.sections} />;
}
