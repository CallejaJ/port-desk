import { getRule, payerOf, type Costs, type SegmentId } from "./incoterms";

/**
 * EU customs value and Spanish import VAT, starting from the invoice price and its Incoterm.
 *
 * Legal basis:
 * - Art. 70 UCC (Reg. 952/2013): transaction value = price actually paid or payable.
 * - Art. 71(1)(e) UCC: add transport, insurance, loading and handling up to the place where goods enter the EU.
 * - Art. 72 UCC: exclude transport after entry and import duties or taxes payable in the EU.
 * - Art. 137 UCC-IA (Reg. 2015/2447): air freight share included in the customs value follows Annex 23-01.
 * - Art. 83 Ley 37/1992 (IVA): VAT base = customs value + duties and taxes due on import + incidental costs
 *   (transport, insurance, handling) up to the first place of destination in Spain.
 */
export interface CustomsInput {
  /** Incoterm of the invoice: tells which costs the price already includes. */
  incoterm: string;
  /** Price on the commercial invoice, in EUR. */
  invoiceValue: number;
  /** Logistics cost of each segment, whoever pays it. */
  costs: Costs;
  /** Part of the main freight (S6) that covers the trip up to EU entry, in % (100 for most sea routes). */
  freightShareToEU: number;
  /** Art. 71 additions not in the price: selling commissions, royalties, assists, containers. */
  additions: number;
  /** Art. 72 items included in the price that must be taken out: assembly after import, interest, etc. */
  deductions: number;
  /** Third-country or preferential duty rate from TARIC (%). */
  dutyRate: number;
  /** Anti-dumping or countervailing duty (%), 0 when none. */
  extraDutyRate: number;
  /** Import VAT rate: 21, 10 or 4 in mainland Spain and the Balearic Islands. */
  vatRate: number;
}

export type AdjustmentKind = "add" | "subtract";

/** One line of the customs value build-up, keyed so the UI can translate it. */
export interface Adjustment {
  key: SegmentId | "S6post" | "additions" | "deductions";
  kind: AdjustmentKind;
  amount: number;
}

export interface CustomsResult {
  adjustments: Adjustment[];
  customsValue: number;
  duty: number;
  extraDuty: number;
  vatBaseExtras: number;
  vatBase: number;
  vat: number;
  /** Duties and VAT due at import. */
  totalTaxes: number;
  /** Warnings the UI should show, as string keys. */
  warnings: ("ddpTaxesInPrice" | "airFreightShare" | "negativeValue")[];
}

const round2 = (n: number) => Math.round(n * 100) / 100;
const clampPct = (n: number) => Math.min(100, Math.max(0, n));

export function customsValue(input: CustomsInput, mode: "sea" | "air" | "road" | "multi" = "sea"): CustomsResult {
  const rule = getRule(input.incoterm);
  const share = clampPct(input.freightShareToEU) / 100;
  const c = input.costs;
  const adjustments: Adjustment[] = [];
  const warnings: CustomsResult["warnings"] = [];

  // 1. Costs up to EU entry that the buyer pays outside the invoice must be added.
  for (const id of ["S2", "S3", "S4", "S5", "S6", "S7"] as SegmentId[]) {
    if (payerOf(rule, id) !== "B") continue;
    const amount = id === "S6" ? (c.S6 ?? 0) * share : c[id] ?? 0;
    if (amount > 0) adjustments.push({ key: id, kind: "add", amount });
  }

  // 2. Costs after EU entry that the seller included in the price must be taken out.
  if (payerOf(rule, "S6") === "S" && share < 1 && (c.S6 ?? 0) > 0) {
    adjustments.push({ key: "S6post", kind: "subtract", amount: (c.S6 ?? 0) * (1 - share) });
  }
  for (const id of ["S8", "S9", "S10", "S11"] as SegmentId[]) {
    if (payerOf(rule, id) !== "S") continue;
    const amount = c[id] ?? 0;
    if (amount > 0) adjustments.push({ key: id, kind: "subtract", amount });
  }

  if (input.additions > 0) adjustments.push({ key: "additions", kind: "add", amount: input.additions });
  if (input.deductions > 0) adjustments.push({ key: "deductions", kind: "subtract", amount: input.deductions });

  const raw = adjustments.reduce((acc, a) => acc + (a.kind === "add" ? a.amount : -a.amount), input.invoiceValue);
  if (raw < 0) warnings.push("negativeValue");
  const cv = Math.max(0, raw);

  const duty = (cv * input.dutyRate) / 100;
  const extraDuty = (cv * input.extraDutyRate) / 100;

  // 3. VAT base: incidental costs from EU entry to the first destination in Spain, whoever pays them.
  const vatBaseExtras = (c.S6 ?? 0) * (1 - share) + (c.S8 ?? 0) + (c.S10 ?? 0) + (c.S11 ?? 0);
  const vatBase = cv + duty + extraDuty + vatBaseExtras;
  const vat = (vatBase * input.vatRate) / 100;

  if (rule.code === "DDP") warnings.push("ddpTaxesInPrice");
  if (mode === "air" && share === 1) warnings.push("airFreightShare");

  return {
    adjustments: adjustments.map((a) => ({ ...a, amount: round2(a.amount) })),
    customsValue: round2(cv),
    duty: round2(duty),
    extraDuty: round2(extraDuty),
    vatBaseExtras: round2(vatBaseExtras),
    vatBase: round2(vatBase),
    vat: round2(vat),
    totalTaxes: round2(duty + extraDuty + vat),
    warnings,
  };
}

/** Key dates of the EU low-value e-commerce regime (consignments of intrinsic value up to EUR 150). */
export const LOW_VALUE_DATES = {
  /** End of the EUR 150 duty relief; start of the flat EUR 3 duty per item (tariff line). */
  flatDutyFrom: "2026-07-01",
  /** The flat duty applies until the EU Customs Data Hub for e-commerce is operational. */
  flatDutyUntil: "2028-07-01",
  /** Union Handling Fee of EUR 2 per item on B2C parcels sent directly to consumers. */
  handlingFeeFrom: "2026-11-01",
} as const;

export interface LowValueInput {
  /** Intrinsic value of the goods (price without transport and insurance), EUR. */
  intrinsicValue: number;
  /** Transport and insurance to the consumer, EUR. */
  shipping: number;
  /** Distinct items, counted by tariff classification, not by quantity. */
  items: number;
  vatRate: number;
  /** Import date (YYYY-MM-DD). */
  date: string;
}

export interface LowValueResult {
  eligible: boolean;
  unionDuty: number;
  handlingFee: number;
  vatBase: number;
  vat: number;
  total: number;
}

/**
 * Charges on a B2C low-value consignment. The EUR 3 Union duty is part of the VAT base
 * (AEAT, 16 Oct 2026); the handling fee is not (AEAT, 9 Oct 2026).
 */
export function lowValueCharges(input: LowValueInput): LowValueResult {
  const items = Math.max(1, Math.floor(input.items));
  const eligible = input.intrinsicValue <= 150;
  const d = input.date;
  const flatDuty = eligible && d >= LOW_VALUE_DATES.flatDutyFrom && d < LOW_VALUE_DATES.flatDutyUntil;
  const unionDuty = flatDuty ? 3 * items : 0;
  const handlingFee = d >= LOW_VALUE_DATES.handlingFeeFrom ? 2 * items : 0;
  const vatBase = input.intrinsicValue + input.shipping + unionDuty;
  const vat = (vatBase * input.vatRate) / 100;
  return {
    eligible,
    unionDuty,
    handlingFee,
    vatBase: round2(vatBase),
    vat: round2(vat),
    total: round2(unionDuty + handlingFee + vat),
  };
}
