// Sections of the app and their address, title and description in each language.
// Type-only imports: tools/scripts/og.mjs loads this file directly with Node.
import type { Lang } from "./strings";

export type SectionId =
  | "wizard" | "compare" | "rules"
  | "calculator" | "flow" | "taric" | "procedures" | "updates"
  | "portcall" | "fuel"
  | "glossary" | "quiz";

export interface SectionPage {
  /** Last part of the address: /<slug> in English, /es/<slug> in Spanish. */
  slug: string;
  /** Page title and heading of the preview image. */
  title: string;
  /** Under 160 characters, so search results and link previews show it whole. */
  description: string;
}

export const SECTIONS: Record<SectionId, Record<Lang, SectionPage>> = {
  wizard: {
    en: { slug: "wizard", title: "Incoterm wizard", description: "Answer four plain questions and get the Incoterms 2020 rule that fits your shipment, with two alternatives explained." },
    es: { slug: "asistente", title: "Asistente de Incoterms", description: "Responde cuatro preguntas sencillas y obtén la regla Incoterms 2020 que encaja en tu envío, con dos alternativas explicadas." },
  },
  compare: {
    en: { slug: "comparator", title: "Incoterms cost comparator", description: "Enter the shipment costs once and see, rule by rule, what the seller pays, what the buyer pays and where risk passes." },
    es: { slug: "comparador", title: "Comparador de costes por Incoterm", description: "Introduce una vez los costes del envío y mira, regla a regla, qué paga el vendedor, qué paga el comprador y dónde pasa el riesgo." },
  },
  rules: {
    en: { slug: "incoterms-rules", title: "The 11 Incoterms 2020 rules", description: "The 11 Incoterms 2020 rules from least to most seller responsibility: costs, risk transfer, insurance and transport mode." },
    es: { slug: "reglas-incoterms", title: "Las 11 reglas Incoterms 2020", description: "Las 11 reglas Incoterms 2020, de menor a mayor responsabilidad del vendedor: costes, transmisión del riesgo, seguro y modo de transporte." },
  },
  calculator: {
    en: { slug: "duty-vat-calculator", title: "Customs value, duty and VAT calculator", description: "Go from the invoice and its Incoterm to the EU customs value, the TARIC duty and the Spanish import VAT, with every step explained." },
    es: { slug: "calculadora-aranceles-iva", title: "Calculadora de aranceles e IVA", description: "De la factura y su Incoterm al valor en aduana de la UE, el arancel TARIC y el IVA de importación, con cada paso explicado." },
  },
  flow: {
    en: { slug: "declarations", title: "Customs declarations, from ENS to release", description: "Every import and export declaration in an EU port, step by step: who files it, when, in which system and on which legal basis." },
    es: { slug: "declaraciones", title: "Declaraciones aduaneras, de la ENS al levante", description: "Cada declaración de importación y exportación en un puerto de la UE: quién la presenta, cuándo, en qué sistema y con qué base legal." },
  },
  taric: {
    en: { slug: "taric", title: "TARIC code reader", description: "Split a goods code into chapter, heading and subheadings, learn how to classify and open its measures in the EU TARIC database." },
    es: { slug: "taric", title: "Lector de códigos TARIC", description: "Separa un código de mercancía en capítulo, partida y subpartidas, aprende a clasificar y abre sus medidas en la base TARIC de la UE." },
  },
  procedures: {
    en: { slug: "customs-procedures", title: "Customs procedures and documents", description: "Procedure codes for the DUA, key customs concepts with their legal basis and the document codes you will declare most." },
    es: { slug: "regimenes-aduaneros", title: "Regímenes y documentos aduaneros", description: "Códigos de régimen del DUA, conceptos aduaneros clave con su base legal y los códigos de documento que más declararás." },
  },
  updates: {
    en: { slug: "updates", title: "Customs changes in 2026", description: "CBAM, ICS2, the end of the EUR 150 relief, EUDR and more: dated changes for EU and Spanish trade, each with its official source." },
    es: { slug: "novedades", title: "Novedades aduaneras de 2026", description: "CBAM, ICS2, fin de la franquicia de 150 EUR, EUDR y más: cambios con fecha para la UE y España, cada uno con su fuente oficial." },
  },
  portcall: {
    en: { slug: "ship-agent", title: "The ship agent at a port call", description: "What the ship agent handles before arrival, on board and at departure: notices, NOR, Statement of Facts, letters of protest and clearance." },
    es: { slug: "consignatario", title: "El consignatario en la escala", description: "Qué gestiona el consignatario antes de la llegada, a bordo y a la salida: avisos, NOR, Statement of Facts, cartas de protesta y despacho." },
  },
  fuel: {
    en: { slug: "fuel-cost", title: "Truck fuel cost per trip", description: "Work out the fuel cost of a truck round trip, loaded out and empty back, to price inland legs or check a haulier's quote." },
    es: { slug: "coste-combustible", title: "Coste de combustible por viaje", description: "Calcula el combustible de un viaje en camión, ida cargado y vuelta en vacío, para valorar tramos interiores o revisar una oferta." },
  },
  glossary: {
    en: { slug: "glossary", title: "Port and customs glossary", description: "Acronyms and terms you will meet in a port, at a forwarder, on a transport document or in a customs notice, filterable by topic." },
    es: { slug: "glosario", title: "Glosario portuario y aduanero", description: "Siglas y términos que encontrarás en el puerto, en un transitario, en un documento de transporte o en una nota de la AEAT, por temas." },
  },
  quiz: {
    en: { slug: "self-test", title: "Port and customs self-test", description: "Test yourself on Incoterms, customs value, TARIC, declarations and port operations with random rounds and explained answers." },
    es: { slug: "autotest", title: "Autotest portuario y aduanero", description: "Ponte a prueba en Incoterms, valor en aduana, TARIC, declaraciones y operativa portuaria con rondas al azar y respuestas explicadas." },
  },
};

export const SECTION_IDS = Object.keys(SECTIONS) as SectionId[];

export const isSectionId = (id: string): id is SectionId => (SECTION_IDS as string[]).includes(id);

/** Address of a section, or of the home page when no section is given. */
export function pathFor(lang: Lang, section?: SectionId): string {
  const home = lang === "es" ? "/es" : "/";
  if (!section) return home;
  return `${lang === "es" ? "/es" : ""}/${SECTIONS[section][lang].slug}`;
}

/** Language and section of an address, or null when it is not a page of the app. */
export function parsePath(pathname: string): { lang: Lang; section?: SectionId } | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  for (const lang of ["en", "es"] as const) {
    if (path === pathFor(lang)) return { lang };
    const section = SECTION_IDS.find((id) => path === pathFor(lang, id));
    if (section) return { lang, section };
  }
  return null;
}

/** Section behind a slug. Used by the dynamic routes. */
export function sectionBySlug(lang: Lang, slug: string): SectionId | undefined {
  return SECTION_IDS.find((id) => SECTIONS[id][lang].slug === slug);
}
