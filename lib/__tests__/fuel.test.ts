import { altitudeKm, fuelCost, type FuelInput } from "../fuel";

const base: FuelInput = {
  pricePerLitre: 1.2,
  kmOut: 600,
  kmBack: 600,
  consumptionLoaded: 32,
  consumptionEmpty: 25,
  kmMid: 0,
  kmHigh: 0,
  altitudeAdjust: false,
  refundPerLitre: 0,
};

describe("fuel cost per trip", () => {
  it("applies loaded consumption out and empty consumption back", () => {
    const r = fuelCost(base);
    expect(r.litresOut).toBe(192);
    expect(r.litresBack).toBe(150);
    expect(r.cost).toBeCloseTo(342 * 1.2, 2);
    expect(r.costPerKm).toBeCloseTo((342 * 1.2) / 1200, 2);
  });
  it("reproduces the Lima-Arequipa example with altitude weighting", () => {
    // 1,000 km with 124 km between 1,000 and 2,500 m → 1,024.8 km. 10 and 13 km per gallon, S/ 21.07 per gallon.
    expect(altitudeKm(1000, 124, 0)).toBeCloseTo(1024.8, 6);
    const perGallon = fuelCost({ ...base, pricePerLitre: 21.07, kmOut: 1000, kmBack: 1000, consumptionLoaded: 10, consumptionEmpty: 100 / 13, kmMid: 124, altitudeAdjust: true });
    expect(Math.round(perGallon.cost)).toBe(3820);
  });
  it("weights km above 2,500 m by 1.40 and caps altitude km at the leg length", () => {
    expect(altitudeKm(100, 0, 100)).toBeCloseTo(140, 6);
    expect(altitudeKm(100, 80, 50)).toBeCloseTo(50 * 1.4 + 50 * 1.2, 6);
  });
  it("ignores altitude when the adjustment is off", () => {
    expect(fuelCost({ ...base, kmMid: 300 }).litresOut).toBe(192);
  });
  it("subtracts the professional diesel refund", () => {
    const r = fuelCost({ ...base, refundPerLitre: 0.049 });
    expect(r.refund).toBeCloseTo(342 * 0.049, 2);
    expect(r.cost).toBeCloseTo(r.grossCost - r.refund, 2);
  });
  it("treats negative or empty inputs as zero", () => {
    const r = fuelCost({ ...base, kmOut: -5, kmBack: 0 });
    expect(r.cost).toBe(0);
    expect(r.costPerKm).toBe(0);
  });
});
