import type { MetadataRoute } from "next";
import { SECTION_IDS, pathFor, type SectionId } from "@/lib/sections";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // One entry per language of the home page or of a section, linked to each other.
  const page = (priority: number, section?: SectionId): MetadataRoute.Sitemap => {
    const languages = { en: (SITE_URL + pathFor("en", section)).replace(/\/$/, ""), es: SITE_URL + pathFor("es", section) };
    return Object.values(languages).map((url) => ({ url, changeFrequency: "monthly", priority, lastModified: new Date(), alternates: { languages } }));
  };
  return [
    ...page(1),
    ...SECTION_IDS.flatMap((id) => page(0.8, id)),
    { url: `${SITE_URL}/llms.txt`, changeFrequency: "monthly", priority: 0.3 },
  ];
}
