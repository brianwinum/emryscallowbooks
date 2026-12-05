import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DaybookArchive } from "@/components/DaybookArchive";
import { daybookIndex } from "@/content/pages";
import { stamps, type DaybookStamp } from "@/content/daybook";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => (Object.keys(stamps) as DaybookStamp[]).map((stamp) => ({ stamp }));

const titleCase = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

export async function generateMetadata({ params }: { params: Promise<{ stamp: string }> }): Promise<Metadata> {
  const k = (await params).stamp as DaybookStamp;
  if (!stamps[k]) return {};
  return pageMeta({ title: `${titleCase(stamps[k].label)} — The Daybook`, description: daybookIndex.standfirst, path: `/blog/category/${k}/`, og: "seal" });
}

export default async function DaybookCategory({ params }: { params: Promise<{ stamp: string }> }) {
  const k = (await params).stamp as DaybookStamp;
  if (!stamps[k]) notFound();
  return <DaybookArchive stamp={k} />;
}
