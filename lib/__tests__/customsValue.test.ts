import { customsValue, lowValueCharges, type CustomsInput } from "../customsValue";
import { DEFAULT_COSTS } from "../incoterms";

const base: CustomsInput = {
  incoterm: "FOB",
  invoiceValue: 20000,
  costs: { ...DEFAULT_COSTS },
  freightShareToEU: 100,
  additions: 0,
  deductions: 0,
  dutyRate: 4,
  extraDutyRate: 0,
  vatRate: 21,
};
const c = DEFAULT_COSTS;

describe("customs value from the invoice Incoterm", () => {
  it("FOB adds freight and insurance up to the EU border", () => {
    const r = customsValue(base);
    expect(r.customsValue).toBe(20000 + c.S6 + c.S7);
    expect(r.adjustments.map((a) => a.key)).toEqual(["S6", "S7"]);
  });
  it("CIF is already a border value", () => {
    expect(customsValue({ ...base, incoterm: "CIF" }).customsValue).toBe(20000);
  });
  it("EXW adds everything up to EU entry", () => {
    const r = customsValue({ ...base, incoterm: "EXW" });
    expect(r.customsValue).toBe(20000 + c.S2 + c.S3 + c.S4 + c.S5 + c.S6 + c.S7);
  });
  it("DAP removes destination handling and on-carriage included in the price", () => {
    const r = customsValue({ ...base, incoterm: "DAP" });
    expect(r.customsValue).toBe(20000 - c.S8 - c.S10);
    expect(r.warnings).not.toContain("ddpTaxesInPrice");
  });
  it("DDP removes post-entry costs and warns about taxes in the price", () => {
    const r = customsValue({ ...base, incoterm: "DDP" });
    expect(r.customsValue).toBe(20000 - c.S8 - c.S9 - c.S10);
    expect(r.warnings).toContain("ddpTaxesInPrice");
  });
  it("only the freight share up to EU entry counts (air, art. 137 IA)", () => {
    const r = customsValue({ ...base, freightShareToEU: 60 }, "air");
    expect(r.customsValue).toBeCloseTo(20000 + c.S6 * 0.6 + c.S7, 6);
    expect(r.vatBaseExtras).toBeCloseTo(c.S6 * 0.4 + c.S8 + c.S10 + c.S11, 6);
    expect(r.warnings).not.toContain("airFreightShare");
  });
  it("warns when air freight is fully included", () => {
    expect(customsValue(base, "air").warnings).toContain("airFreightShare");
  });
  it("applies art. 71 additions and art. 72 deductions", () => {
    expect(customsValue({ ...base, incoterm: "CIF", additions: 500, deductions: 200 }).customsValue).toBe(20300);
  });
  it("builds duty, anti-dumping and the Spanish VAT base", () => {
    const r = customsValue({ ...base, incoterm: "CIF", extraDutyRate: 10 });
    expect(r.duty).toBe(800);
    expect(r.extraDuty).toBe(2000);
    expect(r.vatBase).toBe(20000 + 800 + 2000 + c.S8 + c.S10 + c.S11);
    expect(r.vat).toBeCloseTo(r.vatBase * 0.21, 2);
    expect(r.totalTaxes).toBeCloseTo(r.duty + r.extraDuty + r.vat, 2);
  });
  it("never returns a negative customs value", () => {
    const r = customsValue({ ...base, incoterm: "CIF", deductions: 50000 });
    expect(r.customsValue).toBe(0);
    expect(r.warnings).toContain("negativeValue");
  });
});

describe("low-value consignments", () => {
  const lv = { intrinsicValue: 80, shipping: 8, items: 2, vatRate: 21 };
  it("before 1 Jul 2026: no duty, no fee", () => {
    const r = lowValueCharges({ ...lv, date: "2026-06-30" });
    expect(r.unionDuty).toBe(0);
    expect(r.handlingFee).toBe(0);
    expect(r.vat).toBeCloseTo(88 * 0.21, 2);
  });
  it("from 1 Jul 2026: EUR 3 per item, inside the VAT base", () => {
    const r = lowValueCharges({ ...lv, date: "2026-07-01" });
    expect(r.unionDuty).toBe(6);
    expect(r.handlingFee).toBe(0);
    expect(r.vatBase).toBe(94);
  });
  it("from 1 Nov 2026: plus EUR 2 handling fee per item, outside the VAT base", () => {
    const r = lowValueCharges({ ...lv, date: "2026-12-20" });
    expect(r.handlingFee).toBe(4);
    expect(r.vatBase).toBe(94);
    expect(r.total).toBeCloseTo(6 + 4 + 94 * 0.21, 2);
  });
  it("the flat duty ends on 1 Jul 2028", () => {
    expect(lowValueCharges({ ...lv, date: "2028-07-01" }).unionDuty).toBe(0);
  });
  it("above EUR 150 is not eligible for the flat duty", () => {
    const r = lowValueCharges({ ...lv, intrinsicValue: 200, date: "2026-12-20" });
    expect(r.eligible).toBe(false);
    expect(r.unionDuty).toBe(0);
  });
});
