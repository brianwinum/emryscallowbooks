import type { Metadata } from "next";
import { DaybookArchive } from "@/components/DaybookArchive";
import { JsonLd } from "@/components/JsonLd";
import { daybookIndex } from "@/content/pages";
import { pageMeta, blogJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "The Daybook", description: daybookIndex.standfirst, path: "/blog/", og: "seal" });

export default function DaybookIndex() {
  return (
    <>
      <DaybookArchive />
      <JsonLd data={blogJsonLd()} />
    </>
  );
}
