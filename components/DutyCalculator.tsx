"use client";

import { useMemo, useState } from "react";
import { useLang, type Key } from "@/lib/i18n";
import { DEFAULT_COSTS, RULES, SEGMENTS, type Costs, type SegmentId } from "@/lib/incoterms";
import { customsValue, lowValueCharges, type Adjustment } from "@/lib/customsValue";
import { eur, parseNum } from "@/lib/format";
import SectionHead from "./SectionHead";
import SourceList from "./SourceList";
import { MODE_LABEL } from "./Comparator";
import type { Mode } from "./Workspace";

const WARN_KEY: Record<string, Key> = { ddpTaxesInPrice: "warnDdp", airFreightShare: "warnAir", negativeValue: "warnNegative" };

function NumField({ id, label, value, onChange, hint }: { id: string; label: string; value: number; onChange: (n: number) => void; hint?: string }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="number" inputMode="decimal" value={value} onChange={(e) => onChange(parseNum(e.target.value))} />
      {hint && <small className="hint">{hint}</small>}
    </div>
  );
}

export default function DutyCalculator() {
  const { t, lang } = useLang();
  const [incoterm, setIncoterm] = useState("FOB");
  const [mode, setMode] = useState<Mode>("sea");
  const [invoiceValue, setInvoice] = useState(20000);
  const [costs, setCosts] = useState<Costs>({ ...DEFAULT_COSTS });
  const [share, setShare] = useState(100);
  const [additions, setAdditions] = useState(0);
  const [deductions, setDeductions] = useState(0);
  const [dutyRate, setDuty] = useState(4);
  const [extra, setExtra] = useState(0);
  const [vatRate, setVat] = useState(21);

  const r = useMemo(
    () => customsValue({ incoterm, invoiceValue, costs, freightShareToEU: share, additions, deductions, dutyRate, extraDutyRate: extra, vatRate }, mode),
    [incoterm, invoiceValue, costs, share, additions, deductions, dutyRate, extra, vatRate, mode],
  );

  const lineLabel = (a: Adjustment) => {
    if (a.key === "S6post") return t("lineS6post");
    if (a.key === "additions") return t("lineAdditions");
    if (a.key === "deductions") return t("lineDeductions");
    const seg = SEGMENTS.find((s) => s.id === a.key);
    return `${a.key} · ${seg?.full[lang] ?? ""}`;
  };
  const lineWhy = (a: Adjustment) => (a.key === "additions" || a.key === "deductions" ? "" : a.kind === "add" ? t("whyAdd") : t("whySub"));

  // Low-value parcel calculator.
  const [lvValue, setLvValue] = useState(80);
  const [lvShip, setLvShip] = useState(8);
  const [lvItems, setLvItems] = useState(2);
  const [lvDate, setLvDate] = useState("2026-12-20");
  const lv = lowValueCharges({ intrinsicValue: lvValue, shipping: lvShip, items: lvItems, vatRate, date: lvDate });

  return (
    <section>
      <SectionHead eyebrow={t("calcEyebrow")} title={t("calcTitle")} lead={t("calcLead")} />
      <div className="grid">
        <div className="panel">
          <h2>{t("invoice")}</h2>
          <div className="field-pair">
            <NumField id="d-inv" label={t("invoiceValue")} value={invoiceValue} onChange={setInvoice} />
            <div className="field">
              <label htmlFor="d-inc">{t("invoiceIncoterm")}</label>
              <select id="d-inc" value={incoterm} onChange={(e) => setIncoterm(e.target.value)}>
                {RULES.map((x) => (
                  <option key={x.code} value={x.code}>{x.code} · {x.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="field-pair">
            <div className="field">
              <label htmlFor="d-mode">{t("transportMode")}</label>
              <select id="d-mode" value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
                {(Object.keys(MODE_LABEL) as Mode[]).map((m) => (
                  <option key={m} value={m}>{t(MODE_LABEL[m])}</option>
                ))}
              </select>
            </div>
            <NumField id="d-share" label={t("freightShare")} value={share} onChange={setShare} />
          </div>
          <small className="hint block">{t("freightShareHint")}</small>
          <div className="field-pair">
            <NumField id="d-add" label={t("additions")} value={additions} onChange={setAdditions} hint={t("additionsHint")} />
            <NumField id="d-ded" label={t("deductions")} value={deductions} onChange={setDeductions} hint={t("deductionsHint")} />
          </div>

          <h2 className="spaced">{t("rates")}</h2>
          <div className="field-pair">
            <NumField id="d-duty" label={t("dutyRate")} value={dutyRate} onChange={setDuty} />
            <NumField id="d-extra" label={t("extraDuty")} value={extra} onChange={setExtra} />
          </div>
          <div className="field">
            <label htmlFor="d-vat">{t("vatRate")}</label>
            <select id="d-vat" value={vatRate} onChange={(e) => setVat(Number(e.target.value))}>
              <option value={21}>{t("vat21")}</option>
              <option value={10}>{t("vat10")}</option>
              <option value={4}>{t("vat4")}</option>
            </select>
          </div>

          <details className="more" open>
            <summary>{t("logistics")}</summary>
            <small className="hint block">{t("logisticsHint")}</small>
            <div className="seg-grid">
              {SEGMENTS.filter((s) => s.id !== "S1").map((s) => (
                <NumField key={s.id} id={`d-${s.id}`} label={`${s.id} · ${s.short[lang]}`} value={costs[s.id]}
                  onChange={(n) => setCosts((c) => ({ ...c, [s.id as SegmentId]: n }))} />
              ))}
            </div>
          </details>
        </div>

        <div className="panel">
          <h2>{t("buildUp")}</h2>
          <table className="data ledger">
            <tbody>
              <tr>
                <td>{t("lineInvoice")} <span className="code">({incoterm})</span></td>
                <td className="num">{eur(invoiceValue, lang)}</td>
              </tr>
              {r.adjustments.map((a) => (
                <tr key={a.key + a.kind}>
                  <td>
                    <span className={"sign " + a.kind}>{a.kind === "add" ? "+" : "−"}</span> {lineLabel(a)}
                    {lineWhy(a) && <div className="muted-small">{lineWhy(a)}</div>}
                  </td>
                  <td className="num">{a.kind === "add" ? "" : "−"}{eur(a.amount, lang)}</td>
                </tr>
              ))}
              <tr className="total">
                <td>{t("customsValue")}</td>
                <td className="num">{eur(r.customsValue, lang)}</td>
              </tr>
              <tr>
                <td>{t("duty")} ({dutyRate}%)</td>
                <td className="num">{eur(r.duty, lang)}</td>
              </tr>
              {r.extraDuty > 0 && (
                <tr>
                  <td>{t("extraDutyLine")} ({extra}%)</td>
                  <td className="num">{eur(r.extraDuty, lang)}</td>
                </tr>
              )}
              <tr>
                <td>+ {t("vatBaseExtras")}</td>
                <td className="num">{eur(r.vatBaseExtras, lang)}</td>
              </tr>
              <tr className="subtotal">
                <td>{t("vatBase")}</td>
                <td className="num">{eur(r.vatBase, lang)}</td>
              </tr>
              <tr>
                <td>{t("vat")} ({vatRate}%)</td>
                <td className="num">{eur(r.vat, lang)}</td>
              </tr>
              <tr className="total accent">
                <td>{t("totalTaxes")}</td>
                <td className="num">{eur(r.totalTaxes, lang)}</td>
              </tr>
            </tbody>
          </table>
          {r.warnings.map((w) => (
            <div key={w} className="alert warn">{t(WARN_KEY[w])}</div>
          ))}
          <div className="alert">{t("vatDeferral")}</div>

          <h2 className="spaced">{t("lowTitle")}</h2>
          <p className="panel-sub">{t("lowLead")}</p>
          <div className="field-pair">
            <NumField id="l-val" label={t("lowIntrinsic")} value={lvValue} onChange={setLvValue} />
            <NumField id="l-ship" label={t("lowShipping")} value={lvShip} onChange={setLvShip} />
          </div>
          <div className="field-pair">
            <NumField id="l-items" label={t("lowItems")} value={lvItems} onChange={setLvItems} />
            <div className="field">
              <label htmlFor="l-date">{t("lowDate")}</label>
              <input id="l-date" type="date" value={lvDate} onChange={(e) => setLvDate(e.target.value)} />
            </div>
          </div>
          {!lv.eligible && <div className="alert warn">{t("lowNotEligible")}</div>}
          <table className="data ledger">
            <tbody>
              <tr><td>{t("unionDuty")}</td><td className="num">{eur(lv.unionDuty, lang)}</td></tr>
              <tr><td>{t("vatBase")}</td><td className="num">{eur(lv.vatBase, lang)}</td></tr>
              <tr><td>{t("vat")} ({vatRate}%)</td><td className="num">{eur(lv.vat, lang)}</td></tr>
              <tr><td>{t("handlingFee")}</td><td className="num">{eur(lv.handlingFee, lang)}</td></tr>
              <tr className="total accent"><td>{t("lowTotal")}</td><td className="num">{eur(lv.total, lang)}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <SourceList
        sources={[
          { label: "Reg. (EU) 952/2013, arts. 70-72", url: "https://eur-lex.europa.eu/eli/reg/2013/952/oj" },
          { label: "Ley 37/1992 del IVA, art. 83", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740" },
          { label: "European Commission: EUR 3 flat duty", url: "https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en" },
          { label: "AEAT: Novedades 2026", url: "https://sede.agenciatributaria.gob.es/Sede/aduanas/novedades/2026.html" },
        ]}
      />
    </section>
  );
}
