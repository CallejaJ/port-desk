import { RULES, SEGMENTS, DEFAULT_COSTS, computeRule, computeAll, recommend, availableRules, dutyAndVat, type ShipmentInput } from "../incoterms";

const input: ShipmentInput = { value: 20000, duty: 4, vat: 21, costs: { ...DEFAULT_COSTS } };

describe("rule integrity", () => {
  it("has exactly 11 rules", () => expect(RULES).toHaveLength(11));
  it("assigns a payer to all 11 segments", () => {
    for (const r of RULES) expect(r.pay).toHaveLength(SEGMENTS.length);
  });
  it("only CIF and CIP require insurance, with ICC C and ICC A", () => {
    const mand = Object.fromEntries(RULES.filter((r) => r.insMandatory).map((r) => [r.code, r.insMandatory]));
    expect(mand).toEqual({ CIF: "ICC C", CIP: "ICC A" });
  });
  it("sea-only rules are FAS, FOB, CFR and CIF", () => {
    expect(RULES.filter((r) => r.mode === "sea").map((r) => r.code).sort()).toEqual(["CFR", "CIF", "FAS", "FOB"]);
  });
  it("every rule has bilingual text and a risk point", () => {
    for (const r of RULES) {
      expect(r.plain.en && r.plain.es && r.riskPoint.en && r.riskPoint.es).toBeTruthy();
    }
  });
  it("only DDP makes the seller the importer", () => {
    expect(RULES.filter((r) => r.importer === "seller").map((r) => r.code)).toEqual(["DDP"]);
  });
});

describe("cost engine", () => {
  it("EXW: the seller pays only packing", () => expect(computeRule("EXW", input).seller).toBe(DEFAULT_COSTS.S1));
  it("DDP: the buyer pays only unloading", () => expect(computeRule("DDP", input).buyer).toBe(DEFAULT_COSTS.S11));
  it("total cost is the same for every rule", () => {
    const totals = computeAll(RULES.map((r) => r.code), input).map((x) => Math.round(x.total));
    expect(new Set(totals).size).toBe(1);
  });
  it("CIF costs the seller exactly the insurance more than CFR", () => {
    expect(computeRule("CIF", input).seller).toBeCloseTo(computeRule("CFR", input).seller + DEFAULT_COSTS.S7, 5);
  });
  it("customs value is a CIF-type value at the EU border", () => {
    const pre = DEFAULT_COSTS.S1 + DEFAULT_COSTS.S2 + DEFAULT_COSTS.S3 + DEFAULT_COSTS.S4 + DEFAULT_COSTS.S5 + DEFAULT_COSTS.S6 + DEFAULT_COSTS.S7;
    const r = dutyAndVat(input);
    expect(r.customsValue).toBe(20000 + pre);
    expect(r.duty).toBeCloseTo(r.customsValue * 0.04, 6);
    const vatBase = r.customsValue + r.duty + DEFAULT_COSTS.S8 + DEFAULT_COSTS.S10 + DEFAULT_COSTS.S11;
    expect(r.vat).toBeCloseTo(vatBase * 0.21, 6);
  });
});

describe("recommendation engine", () => {
  it("seller pays freight without destination risk → C group", () => {
    const top = recommend({ transport: "sea", carriage: "seller", responsibility: "paidto", import: "buyer" })[0].rule.code;
    expect(["CFR", "CIF", "CPT", "CIP"]).toContain(top);
  });
  it("minimum responsibility → EXW or FCA", () => {
    const top = recommend({ transport: "road", carriage: "buyer", responsibility: "min", import: "buyer" })[0].rule.code;
    expect(["EXW", "FCA"]).toContain(top);
  });
  it("everything included and seller imports → DDP", () => {
    expect(recommend({ transport: "road", carriage: "seller", responsibility: "destination", import: "seller" })[0].rule.code).toBe("DDP");
  });
  it("containers handed over at the terminal → FCA", () => {
    expect(recommend({ transport: "multi", carriage: "buyer", responsibility: "onboard", import: "buyer" })[0].rule.code).toBe("FCA");
  });
  it("air mode offers no sea-only rules", () => {
    const codes = availableRules("air").map((r) => r.code);
    expect(codes).not.toContain("FOB");
    expect(codes).not.toContain("CIF");
  });
});
