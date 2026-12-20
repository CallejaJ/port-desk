/**
 * Fuel cost of a round trip by truck: loaded on the way out, empty on the way back.
 *
 *   C = P × (Km_out × Q_loaded / 100 + Km_back × Q_empty / 100)
 *
 * P is the price per litre without VAT (VAT is deductible for a haulier), Q is consumption in L/100 km.
 * Optional altitude weighting multiplies km driven between 1,000 and 2,500 m by 1.20 and above 2,500 m by 1.40,
 * the factors of the Peruvian MTC freight cost study (1991). Using them for diesel is an assumption: skip them
 * when your consumption figure was measured on that route.
 */
export interface FuelInput {
  /** Diesel price per litre without VAT, EUR. */
  pricePerLitre: number;
  kmOut: number;
  kmBack: number;
  /** Consumption loaded, L/100 km. */
  consumptionLoaded: number;
  /** Consumption empty, L/100 km. */
  consumptionEmpty: number;
  /** Km of each leg driven between 1,000 and 2,500 m above sea level. */
  kmMid: number;
  /** Km of each leg driven above 2,500 m. */
  kmHigh: number;
  altitudeAdjust: boolean;
  /** Partial excise refund for professional diesel, EUR per litre (0 if not applicable). */
  refundPerLitre: number;
}

export interface FuelResult {
  adjKmOut: number;
  adjKmBack: number;
  litresOut: number;
  litresBack: number;
  litres: number;
  grossCost: number;
  refund: number;
  cost: number;
  /** Net cost per real km driven. */
  costPerKm: number;
}

export const ALTITUDE_FACTORS = { mid: 1.2, high: 1.4 } as const;

const round2 = (n: number) => Math.round(n * 100) / 100;
const nonNeg = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

/** Km weighted by altitude. Altitude km are capped so they never exceed the leg length. */
export function altitudeKm(km: number, kmMid: number, kmHigh: number): number {
  const total = nonNeg(km);
  const high = Math.min(nonNeg(kmHigh), total);
  const mid = Math.min(nonNeg(kmMid), total - high);
  return total - mid - high + mid * ALTITUDE_FACTORS.mid + high * ALTITUDE_FACTORS.high;
}

export function fuelCost(i: FuelInput): FuelResult {
  const adjKmOut = i.altitudeAdjust ? altitudeKm(i.kmOut, i.kmMid, i.kmHigh) : nonNeg(i.kmOut);
  const adjKmBack = i.altitudeAdjust ? altitudeKm(i.kmBack, i.kmMid, i.kmHigh) : nonNeg(i.kmBack);
  const litresOut = (adjKmOut * nonNeg(i.consumptionLoaded)) / 100;
  const litresBack = (adjKmBack * nonNeg(i.consumptionEmpty)) / 100;
  const litres = litresOut + litresBack;
  const grossCost = litres * nonNeg(i.pricePerLitre);
  const refund = Math.min(litres * nonNeg(i.refundPerLitre), grossCost);
  const cost = grossCost - refund;
  const realKm = nonNeg(i.kmOut) + nonNeg(i.kmBack);
  return {
    adjKmOut: round2(adjKmOut),
    adjKmBack: round2(adjKmBack),
    litresOut: round2(litresOut),
    litresBack: round2(litresBack),
    litres: round2(litres),
    grossCost: round2(grossCost),
    refund: round2(refund),
    cost: round2(cost),
    costPerKm: realKm ? round2(cost / realKm) : 0,
  };
}
