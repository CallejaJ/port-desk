import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Workspace from "@/components/Workspace";
import { SECTIONS, SECTION_IDS, sectionBySlug } from "@/lib/sections";
import { localizedMetadata } from "@/lib/seo";

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTION_IDS.map((id) => ({ section: SECTIONS[id].es.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return localizedMetadata("es", sectionBySlug("es", (await params).section));
}

export default async function SpanishSectionPage({ params }: Props) {
  const section = sectionBySlug("es", (await params).section);
  if (!section) notFound();
  return <Workspace section={section} />;
}
