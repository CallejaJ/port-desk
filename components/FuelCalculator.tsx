"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { fuelCost } from "@/lib/fuel";
import { eur, parseNum } from "@/lib/format";
import SectionHead from "./SectionHead";
import FuelFormula from "./FuelFormula";

function NumField({ id, label, value, onChange, hint, step }: { id: string; label: string; value: number; onChange: (n: number) => void; hint?: string; step?: string }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="number" inputMode="decimal" step={step} value={value} onChange={(e) => onChange(parseNum(e.target.value))} />
      {hint && <small className="hint">{hint}</small>}
    </div>
  );
}

export default function FuelCalculator() {
  const { t, lang } = useLang();
  const [price, setPrice] = useState(1.2);
  const [kmOut, setKmOut] = useState(660);
  const [kmBack, setKmBack] = useState(660);
  const [qLoaded, setQLoaded] = useState(32);
  const [qEmpty, setQEmpty] = useState(25);
  const [altitude, setAltitude] = useState(false);
  const [kmMid, setKmMid] = useState(0);
  const [kmHigh, setKmHigh] = useState(0);
  const [refund, setRefund] = useState(0);

  const r = fuelCost({
    pricePerLitre: price, kmOut, kmBack, consumptionLoaded: qLoaded, consumptionEmpty: qEmpty,
    kmMid, kmHigh, altitudeAdjust: altitude, refundPerLitre: refund,
  });
  const num = (n: number) => n.toLocaleString(lang === "es" ? "es-ES" : "en-GB", { maximumFractionDigits: 1 });

  return (
    <section>
      <SectionHead eyebrow={t("fuelEyebrow")} title={t("fuelTitle")} lead={t("fuelLead")} />
      <FuelFormula />
      <div className="grid">
        <div className="panel">
          <h2>{t("fuelData")}</h2>
          <NumField id="f-price" label={t("fuelPrice")} value={price} onChange={setPrice} step="0.01" hint={t("fuelPriceHint")} />
          <div className="field-pair">
            <NumField id="f-out" label={t("fuelKmOut")} value={kmOut} onChange={setKmOut} />
            <NumField id="f-back" label={t("fuelKmBack")} value={kmBack} onChange={setKmBack} />
          </div>
          <div className="field-pair">
            <NumField id="f-ql" label={t("fuelQLoaded")} value={qLoaded} onChange={setQLoaded} step="0.1" />
            <NumField id="f-qe" label={t("fuelQEmpty")} value={qEmpty} onChange={setQEmpty} step="0.1" />
          </div>
          <small className="hint block">{t("fuelQHint")}</small>
          <label className="switch">
            <input type="checkbox" checked={altitude} onChange={(e) => setAltitude(e.target.checked)} />
            <span>
              {t("fuelAltitude")}
              <small>{t("fuelAltitudeHint")}</small>
            </span>
          </label>
          {altitude && (
            <div className="field-pair">
              <NumField id="f-mid" label={t("fuelKmMid")} value={kmMid} onChange={setKmMid} />
              <NumField id="f-high" label={t("fuelKmHigh")} value={kmHigh} onChange={setKmHigh} />
            </div>
          )}
          <NumField id="f-refund" label={t("fuelRefund")} value={refund} onChange={setRefund} step="0.001" hint={t("fuelRefundHint")} />
        </div>

        <div className="panel">
          <h2>{t("fuelResult")}</h2>
          <table className="data ledger">
            <thead>
              <tr><th /><th className="num">{t("fuelAdjKm")}</th><th className="num">{t("fuelLitres")}</th></tr>
            </thead>
            <tbody>
              <tr><td>{t("fuelOut")}</td><td className="num">{num(r.adjKmOut)}</td><td className="num">{num(r.litresOut)}</td></tr>
              <tr><td>{t("fuelBack")}</td><td className="num">{num(r.adjKmBack)}</td><td className="num">{num(r.litresBack)}</td></tr>
              <tr className="subtotal"><td /><td className="num">{num(r.adjKmOut + r.adjKmBack)}</td><td className="num">{num(r.litres)}</td></tr>
            </tbody>
          </table>
          <table className="data ledger">
            <tbody>
              <tr><td>{t("fuelGross")} ({num(r.litres)} L × {eur(price, lang, 3)})</td><td className="num">{eur(r.grossCost, lang)}</td></tr>
              {r.refund > 0 && <tr><td>− {t("fuelRefundLine")}</td><td className="num">−{eur(r.refund, lang)}</td></tr>}
              <tr className="total accent"><td>{t("fuelTotal")}</td><td className="num">{eur(r.cost, lang)}</td></tr>
              <tr><td>{t("fuelPerKm")}</td><td className="num">{eur(r.costPerKm, lang)}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
