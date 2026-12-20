"use client";

import { useMemo, useState } from "react";
import { useLang, type Key } from "@/lib/i18n";
import { RULES, SEGMENTS, computeAll, dutyAndVat, type SegmentId } from "@/lib/incoterms";
import { eur, parseNum } from "@/lib/format";
import SectionHead from "./SectionHead";
import CostChain from "./CostChain";
import type { Mode, ShipmentState } from "./Workspace";

export const MODE_LABEL: Record<Mode, Key> = { sea: "modeSea", air: "modeAir", road: "modeRoad", multi: "modeMulti" };

interface Props {
  shipment: ShipmentState;
  setShipment: (fn: (s: ShipmentState) => ShipmentState) => void;
  selected: string[];
  setSelected: (s: string[]) => void;
}

export default function Comparator({ shipment, setShipment, selected, setSelected }: Props) {
  const { t, lang } = useLang();
  const [role, setRole] = useState<"seller" | "buyer">("seller");
  const [expert, setExpert] = useState(false);
  const [chainRule, setChainRule] = useState(selected[0] ?? "CIF");
  const input = { value: shipment.value, duty: shipment.duty, vat: shipment.vat, costs: shipment.costs };
  const rows = useMemo(
    () => computeAll(selected, { value: shipment.value, duty: shipment.duty, vat: shipment.vat, costs: shipment.costs }),
    [selected, shipment],
  );
  const sorted = [...rows].sort((a, b) => a[role] - b[role]);
  const best = sorted[0]?.[role] ?? 0;
  const chain = selected.includes(chainRule) ? chainRule : selected[0];

  const set = (patch: Partial<ShipmentState>) => setShipment((s) => ({ ...s, ...patch }));
  const setCost = (id: SegmentId, v: number) => setShipment((s) => ({ ...s, costs: { ...s.costs, [id]: v } }));

  function toggle(code: string) {
    setSelected(selected.includes(code) ? selected.filter((c) => c !== code) : [...selected, code]);
  }

  return (
    <section>
      <SectionHead eyebrow={t("cmpEyebrow")} title={t("cmpTitle")} lead={t("cmpLead")} />
      <div className="grid grid-side">
        <div className="panel">
          <h2>{t("shipment")}</h2>
          <div className="field">
            <label htmlFor="c-value">{t("goodsValue")}</label>
            <input id="c-value" type="number" inputMode="decimal" value={shipment.value} onChange={(e) => set({ value: parseNum(e.target.value) })} />
          </div>
          <div className="field-pair">
            <div className="field">
              <label htmlFor="c-duty">{t("dutyPct")}</label>
              <input id="c-duty" type="number" inputMode="decimal" value={shipment.duty} onChange={(e) => set({ duty: parseNum(e.target.value) })} />
            </div>
            <div className="field">
              <label htmlFor="c-vat">{t("vatPct")}</label>
              <input id="c-vat" type="number" inputMode="decimal" value={shipment.vat} onChange={(e) => set({ vat: parseNum(e.target.value) })} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="c-mode">{t("transportMode")}</label>
            <select id="c-mode" value={shipment.mode} onChange={(e) => set({ mode: e.target.value as Mode })}>
              {(Object.keys(MODE_LABEL) as Mode[]).map((m) => (
                <option key={m} value={m}>{t(MODE_LABEL[m])}</option>
              ))}
            </select>
          </div>
          <details className="more">
            <summary>{t("segCosts")}</summary>
            <div className="seg-grid">
              {SEGMENTS.map((s) => (
                <div className="field" key={s.id}>
                  <label htmlFor={`c-${s.id}`}>{s.id} · {s.short[lang]}</label>
                  <input id={`c-${s.id}`} type="number" inputMode="decimal" value={shipment.costs[s.id]} onChange={(e) => setCost(s.id, parseNum(e.target.value))} />
                </div>
              ))}
            </div>
          </details>
          <div className="alert">{t("cmpCallout")}</div>
        </div>

        <div className="panel">
          <div className="toolbar">
            <span className="toolbar-label">{t("viewAs")}</span>
            <div className="seg" role="group">
              <button type="button" aria-pressed={role === "seller"} onClick={() => setRole("seller")}>{t("roleSeller")}</button>
              <button type="button" aria-pressed={role === "buyer"} onClick={() => setRole("buyer")}>{t("roleBuyer")}</button>
            </div>
            <div className="seg" role="group" aria-label={t("detail")}>
              <button type="button" aria-pressed={!expert} onClick={() => setExpert(false)}>{t("detailSimple")}</button>
              <button type="button" aria-pressed={expert} onClick={() => setExpert(true)}>{t("detailExpert")}</button>
            </div>
          </div>

          <h2>{t("rulesToCompare")}</h2>
          <div className="chips">
            {RULES.map((r) => {
              const disabled = r.mode === "sea" && shipment.mode !== "sea";
              return (
                <button key={r.code} type="button" className="chip" aria-pressed={selected.includes(r.code)} disabled={disabled}
                  title={disabled ? t("seaOnly") : r.name} onClick={() => toggle(r.code)}>
                  {r.code}
                </button>
              );
            })}
          </div>

          <div className="table-wrap">
            <table className="data cmp">
              <thead>
                <tr>
                  <th>{t("colRule")}</th>
                  <th className="num">{t("colYour")}</th>
                  {expert && <th className="num">{t("colSeller")}</th>}
                  {expert && <th className="num">{t("colBuyer")}</th>}
                  <th className="num">{t("colTotal")}</th>
                  <th>{t("colRisk")}</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((row) => (
                  <tr key={row.code} className={row.code === chain ? "sel" : ""} onClick={() => setChainRule(row.code)}>
                    <td>
                      <b className="code">{row.code}</b>{" "}
                      {row[role] === best && <span className="pill good">{t("lowest")}</span>}
                      <div className="muted-small">{row.rule.name}</div>
                    </td>
                    <td className="num strong" data-label={t("colYour")}>{eur(row[role], lang, 0)}</td>
                    {expert && <td className="num" data-label={t("colSeller")}>{eur(row.seller, lang, 0)}</td>}
                    {expert && <td className="num" data-label={t("colBuyer")}>{eur(row.buyer, lang, 0)}</td>}
                    <td className="num" data-label={t("colTotal")}>{eur(row.total, lang, 0)}</td>
                    <td className="risk-text" data-label={t("colRisk")}>{row.rule.riskPoint[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {sorted.length > 0 && (
            <div className="alert">
              {t("cmpCheapest", role === "seller" ? t("sellerWord") : t("buyerWord"), sorted[0].code, eur(sorted[0][role], lang, 0))}{" "}
              {t("cvNote", eur(dutyAndVat(input).customsValue, lang, 0))}
            </div>
          )}

          {chain && (
            <>
              <h2 className="spaced">{t("chainTitle")} · <span className="code">{chain}</span></h2>
              <CostChain code={chain} input={input} />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
