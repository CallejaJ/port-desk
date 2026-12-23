import type { Metadata } from "next";
import { SECTIONS, pathFor, type SectionId } from "./sections";
import type { Lang } from "./strings";
import { AUTHOR, GEO, SITE_NAME, SITE_URL, VERSION } from "./site";

/** Search and link-preview texts of the home page. Images come from tools/scripts/og.mjs. */
export const SEO: Record<Lang, { title: string; description: string; locale: string; image: string; imageAlt: string }> = {
  en: {
    title: `${SITE_NAME}: Incoterms, EU customs and port operations desk`,
    description:
      "Free desk guide for port and customs work in the EU and Spain: Incoterms 2020, customs value, duty and import VAT, TARIC codes and summary declarations.",
    locale: "en_US",
    image: "/og.png",
    imageAlt: `${SITE_NAME} screenshot`,
  },
  es: {
    title: `${SITE_NAME}: Incoterms, aduanas UE y operaciones portuarias`,
    description:
      "Guía de mesa gratuita de operaciones portuarias y aduaneras en la UE y España: Incoterms 2020, valor en aduana, aranceles e IVA, TARIC y declaraciones sumarias.",
    locale: "es_ES",
    image: "/og-es.png",
    imageAlt: `${SITE_NAME}, guía de operaciones portuarias y aduaneras`,
  },
};

/** Title, description and preview image of the home page or of one section. */
export function pageSeo(lang: Lang, section?: SectionId): { title: string; description: string; image: string; imageAlt: string } {
  if (!section) return SEO[lang];
  const { title, description } = SECTIONS[section][lang];
  return { title: `${title} | ${SITE_NAME}`, description, image: `/og/${lang}/${section}.png`, imageAlt: `${SITE_NAME}: ${title}` };
}

/** Metadata that changes with the language and section: texts, canonical, hreflang and link previews. */
export function localizedMetadata(lang: Lang, section?: SectionId): Metadata {
  const { title, description, image, imageAlt } = pageSeo(lang, section);
  const url = pathFor(lang, section);
  const en = pathFor("en", section);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { en, es: pathFor("es", section), "x-default": en } },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: SEO[lang].locale,
      alternateLocale: [SEO[lang === "en" ? "es" : "en"].locale],
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const BREADCRUMBS = [
  { name: AUTHOR.name, url: AUTHOR.url },
  { name: SITE_NAME, url: `${SITE_URL}/` },
];

/** Schema.org graph for search engines and generative answer engines. Describe only visible content. */
export function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: SEO.en.description,
        inLanguage: ["en", "es"],
        publisher: { "@id": `${SITE_URL}/#author` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#author`,
        name: AUTHOR.name,
        url: AUTHOR.url,
        jobTitle: "Diseño Web Málaga",
        address: { "@type": "PostalAddress", addressLocality: GEO.placename, addressRegion: "Andalucía", addressCountry: "ES" },
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_URL}/#app`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description: SEO.en.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any modern web browser",
        inLanguage: ["en", "es"],
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        softwareVersion: `${VERSION}-beta`,
        author: { "@id": `${SITE_URL}/#author` },
        areaServed: { "@type": "Country", name: "Spain" },
        featureList: [
          "Incoterms 2020 wizard and cost comparator",
          "EU customs value, duty and Spanish import VAT calculator",
          "Low-value e-commerce charges (EUR 3 duty and EUR 2 handling fee)",
          "TARIC code reader with links to EU measures",
          "Import and export declaration flow: ENS, temporary storage, DUA, exit",
          "Dated 2026 regulatory updates with official sources",
        ],
        screenshot: `${SITE_URL}/og.png`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumbs`,
        itemListElement: BREADCRUMBS.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: b.url })),
      },
    ],
  };
}
