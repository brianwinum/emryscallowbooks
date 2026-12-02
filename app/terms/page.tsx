import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/content/legal";
import { canonical } from "@/lib/seo";

// DRAFT — see content/legal.ts
export const metadata: Metadata = { title: terms.title, alternates: canonical("/terms") };

export default function TermsPage() {
  return <LegalPage title={terms.title} intro={terms.intro} sections={terms.sections} />;
}
