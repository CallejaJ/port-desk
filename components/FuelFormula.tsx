"use client";

import { useLang } from "@/lib/i18n";

/** Subscript inside an SVG <text>: drops the baseline, shrinks the glyphs, then restores both. */
function Sub({ base, sub }: { base: string; sub: string }) {
  return (
    <>
      <tspan className="fx-var">{base}</tspan>
      <tspan className="fx-sub" dy="5">
        {sub}
      </tspan>
      <tspan dy="-5"> </tspan>
    </>
  );
}

/**
 * Fuel cost formula drawn as SVG in maths notation (fraction bar, italic
 * variables, subscripts), with a bilingual legend for every symbol.
 */
export default function FuelFormula() {
  const { t } = useLang();
  const legend: [string, string, string][] = [
    ["C", "", t("fuelSymC")],
    ["P", "", t("fuelSymP")],
    ["d", "1", t("fuelSymD1")],
    ["d", "2", t("fuelSymD2")],
    ["q", "1", t("fuelSymQ1")],
    ["q", "2", t("fuelSymQ2")],
  ];
  return (
    <figure className="formula-math">
      <svg viewBox="0 0 330 84" role="img" aria-label={t("fuelFormula")} className="fx">
        <text x="6" y="50">
          <tspan className="fx-var fx-result">C</tspan>
          <tspan className="fx-op"> = </tspan>
          <tspan className="fx-var">P</tspan>
          <tspan className="fx-op"> · </tspan>
        </text>
        <text x="214" y="33" textAnchor="middle">
          <Sub base="d" sub="1" />
          <tspan className="fx-op">· </tspan>
          <Sub base="q" sub="1" />
          <tspan className="fx-op">+ </tspan>
          <Sub base="d" sub="2" />
          <tspan className="fx-op">· </tspan>
          <Sub base="q" sub="2" />
        </text>
        <line x1="104" y1="44" x2="324" y2="44" className="fx-bar" />
        <text x="214" y="72" textAnchor="middle" className="fx-num">
          100
        </text>
      </svg>
      <figcaption>
        <dl className="fx-legend">
          {legend.map(([b, s, d]) => (
            <div key={b + s}>
              <dt>
                <i>{b}</i>
                {s && <sub>{s}</sub>}
              </dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  );
}
