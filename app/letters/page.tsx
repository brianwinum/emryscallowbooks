import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LettersPanel } from "@/components/LettersPanel";
import { letters } from "@/content/letters";
import { ogImages, canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: letters.heading,
  description: letters.paragraphs[0],
  alternates: canonical("/letters"),
  openGraph: { images: ogImages(), url: "/letters", title: `${letters.heading} · Emrys Callow` },
};

type Status = "idle" | "success" | "invalid" | "error";

export default async function LettersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  // JS-off path: /api/letters redirects here with the result.
  const initial: Status = status === "joined" ? "success" : status === "invalid" ? "invalid" : status === "error" ? "error" : "idle";
  return (
    <>
      <SiteHeader current="/letters" />
      <main id="main" className="page-top">
        <LettersPanel id="letters-page" headingLevel="h1" initialStatus={initial} />
      </main>
      <SiteFooter />
    </>
  );
}
