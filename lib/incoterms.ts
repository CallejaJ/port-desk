import type { L } from "./types";

/** Who pays a segment: S = seller, B = buyer. */
export type Payer = "S" | "B";
/** Transport mode a rule is valid for. */
export type RuleMode = "any" | "sea";
export type SegmentId = "S1" | "S2" | "S3" | "S4" | "S5" | "S6" | "S7" | "S8" | "S9" | "S10" | "S11";

/** One step of the canonical cost chain of an international shipment. */
export interface Segment {
  id: SegmentId;
  short: L;
  full: L;
}

/** One of the 11 Incoterms 2020 rules. */
export interface Rule {
  code: string;
  name: string;
  mode: RuleMode;
  /** Seller responsibility, 0 (EXW) to 8 (DDP). */
  level: number;
  /** Number of segments (by position) after which risk belongs to the buyer. */
  risk: number;
  /** Payer of each segment, aligned with SEGMENTS. */
  pay: Payer[];
  plain: L;
  riskPoint: L;
  mainCarriage: "seller" | "buyer";
  importer: "seller" | "buyer";
  /** Minimum mandatory insurance cover when the rule requires it (CIF, CIP). */
  insMandatory?: "ICC C" | "ICC A";
}

/** Cost per segment, keyed by segment id. */
export type Costs = Record<SegmentId, number>;

export const SEGMENTS: Segment[] = [
  { id: "S1", short: { en: "Packing", es: "Embalaje" }, full: { en: "Export packing and checking", es: "Embalaje y verificación de exportación" } },
  { id: "S2", short: { en: "Loading", es: "Carga origen" }, full: { en: "Loading at the seller's premises", es: "Carga en las instalaciones del vendedor" } },
  { id: "S3", short: { en: "Pre-carriage", es: "Interior origen" }, full: { en: "Inland transport at origin", es: "Transporte interior en origen" } },
  { id: "S4", short: { en: "Export clearance", es: "Aduana export." }, full: { en: "Export customs clearance", es: "Despacho de exportación" } },
  { id: "S5", short: { en: "Origin THC", es: "THC origen" }, full: { en: "Origin terminal handling and loading on board", es: "Manipulación en terminal de origen y carga a bordo" } },
  { id: "S6", short: { en: "Main freight", es: "Flete" }, full: { en: "Main international carriage", es: "Flete principal internacional" } },
  { id: "S7", short: { en: "Insurance", es: "Seguro" }, full: { en: "Cargo insurance for the main carriage", es: "Seguro del transporte principal" } },
  { id: "S8", short: { en: "Destination THC", es: "THC destino" }, full: { en: "Destination terminal handling", es: "Manipulación en terminal de destino" } },
  { id: "S9", short: { en: "Import clearance", es: "Aduana import." }, full: { en: "Import clearance, duties and import VAT", es: "Despacho de importación, aranceles e IVA" } },
  { id: "S10", short: { en: "On-carriage", es: "Interior destino" }, full: { en: "Inland transport at destination", es: "Transporte interior en destino" } },
  { id: "S11", short: { en: "Unloading", es: "Descarga" }, full: { en: "Unloading at the final place", es: "Descarga en el destino final" } },
];

/** Segments whose cost is incurred before the goods enter the EU customs territory (art. 71(1)(e) UCC). */
export const PRE_ENTRY: SegmentId[] = ["S1", "S2", "S3", "S4", "S5", "S6", "S7"];
/** Transport and handling after entry, up to the first destination (art. 83 Spanish VAT Act). */
export const POST_ENTRY: SegmentId[] = ["S8", "S10", "S11"];

const p = (s: string): Payer[] => s.split("") as Payer[];

export const RULES: Rule[] = [
  { code: "EXW", name: "Ex Works", mode: "any", level: 0, risk: 1, pay: p("SBBBBBBBBBB"),
    plain: { en: "You make the goods available at your own premises. Everything else, including export clearance, is the buyer's job.", es: "Pones la mercancía a disposición en tu propio almacén. Todo lo demás, incluida la aduana de exportación, es cosa del comprador." },
    riskPoint: { en: "seller's premises, not loaded", es: "las instalaciones del vendedor, sin cargar" },
    mainCarriage: "buyer", importer: "buyer" },
  { code: "FCA", name: "Free Carrier", mode: "any", level: 1, risk: 4, pay: p("SSSSBBBBBBB"),
    plain: { en: "You hand the goods, cleared for export, to the carrier the buyer appoints. The main carriage is the buyer's.", es: "Entregas la mercancía despachada de exportación al transportista que designa el comprador. El transporte principal es suyo." },
    riskPoint: { en: "delivery to the carrier at origin", es: "la entrega al transportista en origen" },
    mainCarriage: "buyer", importer: "buyer" },
  { code: "FAS", name: "Free Alongside Ship", mode: "sea", level: 2, risk: 4, pay: p("SSSSBBBBBBB"),
    plain: { en: "You place the goods alongside the vessel at the port of shipment. Loading and everything after it is the buyer's.", es: "Dejas la mercancía al costado del buque en el puerto de embarque. La carga y todo lo posterior es del comprador." },
    riskPoint: { en: "alongside the ship at origin", es: "el costado del buque en origen" },
    mainCarriage: "buyer", importer: "buyer" },
  { code: "FOB", name: "Free On Board", mode: "sea", level: 3, risk: 5, pay: p("SSSSSBBBBBB"),
    plain: { en: "You deliver the goods loaded on board the vessel. Freight, insurance and risk are the buyer's from then on. Avoid it for containers: use FCA.", es: "Entregas la mercancía cargada a bordo. Desde ahí flete, seguro y riesgo son del comprador. Evítalo con contenedores: usa FCA." },
    riskPoint: { en: "on board the vessel at origin", es: "a bordo del buque en origen" },
    mainCarriage: "buyer", importer: "buyer" },
  { code: "CFR", name: "Cost and Freight", mode: "sea", level: 4, risk: 5, pay: p("SSSSSSBBBBB"),
    plain: { en: "You pay freight to the destination port, but risk passes to the buyer when loaded at origin. Watch this cost-risk gap.", es: "Pagas el flete hasta el puerto de destino, pero el riesgo pasa al comprador al cargar en origen. Ojo a este desfase coste-riesgo." },
    riskPoint: { en: "on board the vessel at origin", es: "a bordo del buque en origen" },
    mainCarriage: "seller", importer: "buyer" },
  { code: "CIF", name: "Cost, Insurance and Freight", mode: "sea", level: 5, risk: 5, pay: p("SSSSSSSBBBB"), insMandatory: "ICC C",
    plain: { en: "Like CFR, plus you buy insurance with at least ICC (C) cover. Risk still passes on board at origin.", es: "Como CFR, y además contratas un seguro con cobertura mínima ICC (C). El riesgo sigue pasando a bordo en origen." },
    riskPoint: { en: "on board the vessel at origin", es: "a bordo del buque en origen" },
    mainCarriage: "seller", importer: "buyer" },
  { code: "CPT", name: "Carriage Paid To", mode: "any", level: 4, risk: 4, pay: p("SSSSSSBBBBB"),
    plain: { en: "You pay carriage to the agreed destination, but risk passes when you hand over to the first carrier.", es: "Pagas el transporte hasta el destino acordado, pero el riesgo pasa al entregar al primer transportista." },
    riskPoint: { en: "handover to the first carrier", es: "la entrega al primer transportista" },
    mainCarriage: "seller", importer: "buyer" },
  { code: "CIP", name: "Carriage and Insurance Paid To", mode: "any", level: 5, risk: 4, pay: p("SSSSSSSBBBB"), insMandatory: "ICC A",
    plain: { en: "Like CPT, plus you buy all-risks insurance (ICC A). Risk passes at handover to the first carrier.", es: "Como CPT, y además contratas un seguro a todo riesgo (ICC A). El riesgo pasa al entregar al primer transportista." },
    riskPoint: { en: "handover to the first carrier", es: "la entrega al primer transportista" },
    mainCarriage: "seller", importer: "buyer" },
  { code: "DAP", name: "Delivered at Place", mode: "any", level: 6, risk: 10, pay: p("SSSSSSSSBSB"),
    plain: { en: "You bring the goods to the named place, ready for unloading. The buyer handles import clearance and unloading.", es: "Llevas la mercancía al lugar convenido, lista para descargar. El comprador se ocupa de la importación y la descarga." },
    riskPoint: { en: "named place, not unloaded", es: "el lugar de destino, sin descargar" },
    mainCarriage: "seller", importer: "buyer" },
  { code: "DPU", name: "Delivered at Place Unloaded", mode: "any", level: 7, risk: 11, pay: p("SSSSSSSSBSS"),
    plain: { en: "Like DAP, but you also unload. It is the only rule where the seller unloads. Import is still the buyer's.", es: "Como DAP, pero además descargas. Es la única regla en que descarga el vendedor. La importación sigue siendo del comprador." },
    riskPoint: { en: "named place, unloaded", es: "el lugar de destino, ya descargada" },
    mainCarriage: "seller", importer: "buyer" },
  { code: "DDP", name: "Delivered Duty Paid", mode: "any", level: 8, risk: 10, pay: p("SSSSSSSSSSB"),
    plain: { en: "Maximum seller duty: you deliver with import duties and VAT paid. You need an EORI and to act as importer in the destination country.", es: "Máxima obligación del vendedor: entregas con aranceles e IVA pagados. Necesitas EORI y actuar como importador en destino." },
    riskPoint: { en: "named place, not unloaded", es: "el lugar de destino, sin descargar" },
    mainCarriage: "seller", importer: "seller" },
];

/** Example costs (EUR) that preload the comparator. */
export const DEFAULT_COSTS: Costs = {
  S1: 150, S2: 80, S3: 350, S4: 120, S5: 220, S6: 1400, S7: 90, S8: 240, S9: 160, S10: 400, S11: 90,
};

export function getRule(code: string): Rule {
  const r = RULES.find((x) => x.code === code);
  if (!r) throw new Error(`Unknown rule: ${code}`);
  return r;
}

/** Payer of a given segment under a rule. */
export function payerOf(rule: Rule, id: SegmentId): Payer {
  return rule.pay[SEGMENTS.findIndex((s) => s.id === id)];
}

/** Shipment data for the comparator. `value` is the net goods value, before any logistics cost. */
export interface ShipmentInput {
  value: number;
  /** Third-country duty rate at destination (%). */
  duty: number;
  /** Import VAT rate (%). */
  vat: number;
  costs: Costs;
}

export interface RuleResult {
  code: string;
  seller: number;
  buyer: number;
  total: number;
  rule: Rule;
}

/**
 * Import duty and VAT with the EU method:
 * customs value = goods + costs up to EU entry (S1..S7);
 * VAT base = customs value + duty + transport and handling to destination (S8, S10, S11).
 */
export function dutyAndVat(input: ShipmentInput): { customsValue: number; duty: number; vat: number } {
  const sum = (ids: SegmentId[]) => ids.reduce((acc, id) => acc + (input.costs[id] ?? 0), 0);
  const customsValue = input.value + sum(PRE_ENTRY);
  const duty = (customsValue * input.duty) / 100;
  const vat = ((customsValue + duty + sum(POST_ENTRY)) * input.vat) / 100;
  return { customsValue, duty, vat };
}

/** Cost split between seller and buyer for one rule. Import duty and VAT are part of S9. */
export function computeRule(code: string, input: ShipmentInput): RuleResult {
  const rule = getRule(code);
  const { duty, vat } = dutyAndVat(input);
  let seller = 0;
  let buyer = 0;
  SEGMENTS.forEach((seg, i) => {
    let cost = input.costs[seg.id] ?? 0;
    if (seg.id === "S9") cost += duty + vat;
    if (rule.pay[i] === "S") seller += cost;
    else buyer += cost;
  });
  return { code, seller, buyer, total: seller + buyer, rule };
}

export function computeAll(codes: string[], input: ShipmentInput): RuleResult[] {
  return codes.map((c) => computeRule(c, input));
}

/** Answers of the guided wizard. */
export interface WizardAnswers {
  transport?: "sea" | "air" | "road" | "multi";
  carriage?: "seller" | "buyer" | "any";
  responsibility?: "min" | "onboard" | "paidto" | "destination";
  import?: "seller" | "buyer";
}

export interface ScoredRule {
  rule: Rule;
  score: number;
}

/** Rules valid for a transport mode; sea also enables the four sea-only rules. */
export function availableRules(mode: WizardAnswers["transport"]): Rule[] {
  return RULES.filter((r) => r.mode === "any" || (r.mode === "sea" && mode === "sea"));
}

/** Scores the candidate rules against the wizard answers, best first. */
export function recommend(a: WizardAnswers): ScoredRule[] {
  return availableRules(a.transport)
    .map((r): ScoredRule => {
      let score = 0;
      if (a.carriage === "seller" && r.mainCarriage === "seller") score += 3;
      if (a.carriage === "buyer" && r.mainCarriage === "buyer") score += 3;
      if (a.carriage === "any") score += 1;
      const lv = r.level;
      if (a.responsibility === "min") score += lv <= 1 ? 3 : lv <= 2 ? 1 : -2;
      if (a.responsibility === "onboard") score += lv >= 1 && lv <= 3 ? 3 : lv === 0 ? 0 : -1;
      if (a.responsibility === "paidto") score += lv >= 4 && lv <= 5 ? 3 : -1;
      if (a.responsibility === "destination") score += lv >= 6 && lv <= 7 ? 3 : lv === 8 ? 2 : -2;
      if (a.import === "seller") score += r.code === "DDP" ? 4 : -3;
      if (a.import === "buyer") score += r.code === "DDP" ? -3 : 1;
      if (a.transport === "sea" && r.mode === "sea") score += 0.5;
      // Containers by sea: FCA fits better than FOB because the box is handed over at the terminal.
      if (a.transport === "multi" && r.code === "FCA") score += 0.5;
      return { rule: r, score };
    })
    .sort((x, y) => y.score - x.score);
}
