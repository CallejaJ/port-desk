import type { MetadataRoute } from "next";
import { LANG_PATHS } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: SITE_URL, es: `${SITE_URL}${LANG_PATHS.es}` };
  return [
    { url: languages.en, changeFrequency: "monthly", priority: 1, lastModified: new Date(), alternates: { languages } },
    { url: languages.es, changeFrequency: "monthly", priority: 1, lastModified: new Date(), alternates: { languages } },
    { url: `${SITE_URL}/llms.txt`, changeFrequency: "monthly", priority: 0.3 },
  ];
}
