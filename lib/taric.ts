import type { L } from "./types";

/** The 21 sections of the Harmonized System with their chapter ranges. */
export interface HsSection {
  roman: string;
  from: number;
  to: number;
  title: L;
}

export const HS_SECTIONS: HsSection[] = [
  { roman: "I", from: 1, to: 5, title: { en: "Live animals; animal products", es: "Animales vivos y productos del reino animal" } },
  { roman: "II", from: 6, to: 14, title: { en: "Vegetable products", es: "Productos del reino vegetal" } },
  { roman: "III", from: 15, to: 15, title: { en: "Animal, vegetable or microbial fats and oils", es: "Grasas y aceites animales, vegetales o microbianos" } },
  { roman: "IV", from: 16, to: 24, title: { en: "Prepared foodstuffs; beverages; tobacco", es: "Productos alimenticios, bebidas y tabaco" } },
  { roman: "V", from: 25, to: 27, title: { en: "Mineral products", es: "Productos minerales" } },
  { roman: "VI", from: 28, to: 38, title: { en: "Products of the chemical industries", es: "Productos de las industrias químicas" } },
  { roman: "VII", from: 39, to: 40, title: { en: "Plastics and rubber", es: "Plástico y caucho" } },
  { roman: "VIII", from: 41, to: 43, title: { en: "Hides, skins, leather and furskins", es: "Pieles, cueros y peletería" } },
  { roman: "IX", from: 44, to: 46, title: { en: "Wood, cork and basketware", es: "Madera, corcho y cestería" } },
  { roman: "X", from: 47, to: 49, title: { en: "Pulp, paper and paperboard", es: "Pasta de madera, papel y cartón" } },
  { roman: "XI", from: 50, to: 63, title: { en: "Textiles and textile articles", es: "Materias textiles y sus manufacturas" } },
  { roman: "XII", from: 64, to: 67, title: { en: "Footwear, headgear and umbrellas", es: "Calzado, sombreros y paraguas" } },
  { roman: "XIII", from: 68, to: 70, title: { en: "Stone, ceramics and glass", es: "Piedra, cerámica y vidrio" } },
  { roman: "XIV", from: 71, to: 71, title: { en: "Pearls, precious stones and metals", es: "Perlas, piedras y metales preciosos" } },
  { roman: "XV", from: 72, to: 83, title: { en: "Base metals and articles thereof", es: "Metales comunes y sus manufacturas" } },
  { roman: "XVI", from: 84, to: 85, title: { en: "Machinery and electrical equipment", es: "Máquinas y material eléctrico" } },
  { roman: "XVII", from: 86, to: 89, title: { en: "Vehicles, aircraft and vessels", es: "Material de transporte" } },
  { roman: "XVIII", from: 90, to: 92, title: { en: "Optical, medical and measuring instruments; clocks; musical instruments", es: "Instrumentos de óptica, medicina y medida; relojería; instrumentos musicales" } },
  { roman: "XIX", from: 93, to: 93, title: { en: "Arms and ammunition", es: "Armas y municiones" } },
  { roman: "XX", from: 94, to: 96, title: { en: "Miscellaneous manufactured articles", es: "Mercancías y productos diversos" } },
  { roman: "XXI", from: 97, to: 97, title: { en: "Works of art and antiques", es: "Objetos de arte y antigüedades" } },
];

export type TaricLevel = "chapter" | "heading" | "hs" | "cn" | "taric";

export interface TaricPart {
  level: TaricLevel;
  digits: string;
}

export type TaricError = "empty" | "nonDigits" | "badLength" | "badChapter" | "reservedChapter";

export interface TaricParse {
  ok: boolean;
  code: string;
  error?: TaricError;
  parts: TaricPart[];
  section?: HsSection;
  chapter?: number;
}

const LEVELS: { level: TaricLevel; len: number }[] = [
  { level: "chapter", len: 2 },
  { level: "heading", len: 4 },
  { level: "hs", len: 6 },
  { level: "cn", len: 8 },
  { level: "taric", len: 10 },
];

/**
 * Splits a goods code into its levels: chapter (2), HS heading (4), HS subheading (6),
 * Combined Nomenclature (8) and TARIC subheading (10). Spaces and dots are ignored.
 */
export function parseTaric(input: string): TaricParse {
  const code = input.replace(/[\s.]/g, "");
  if (!code) return { ok: false, code, error: "empty", parts: [] };
  if (!/^\d+$/.test(code)) return { ok: false, code, error: "nonDigits", parts: [] };
  if (![2, 4, 6, 8, 10].includes(code.length)) return { ok: false, code, error: "badLength", parts: [] };
  const chapter = Number(code.slice(0, 2));
  if (chapter === 77) return { ok: false, code, error: "reservedChapter", parts: [], chapter };
  const section = HS_SECTIONS.find((s) => chapter >= s.from && chapter <= s.to);
  // Chapters 98 and 99 exist only in the CN for special uses (complete industrial plants, special codes).
  if (!section && chapter !== 98 && chapter !== 99) return { ok: false, code, error: "badChapter", parts: [], chapter };
  const parts = LEVELS.filter((l) => l.len <= code.length).map((l) => ({ level: l.level, digits: code.slice(0, l.len) }));
  return { ok: true, code, parts, section, chapter };
}

/** Pads a valid code to the 10 digits the EU TARIC database expects. */
export function toTen(code: string): string {
  return code.padEnd(10, "0");
}

/** Link to the measures of a code in the European Commission TARIC consultation. */
export function taricUrl(code: string, lang: "en" | "es"): string {
  return `https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=${lang}&Taric=${toTen(code)}`;
}
