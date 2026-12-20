"use client";

import { useLang } from "@/lib/i18n";
import { SEGMENTS, dutyAndVat, getRule, type ShipmentInput } from "@/lib/incoterms";
import { eur } from "@/lib/format";

/** The 11 cost segments coloured by payer, with a marker where risk passes to the buyer. */
export default function CostChain({ code, input }: { code: string; input: ShipmentInput }) {
  const { t, lang } = useLang();
  const rule = getRule(code);
  const { duty, vat } = dutyAndVat(input);
  const nodes: React.ReactNode[] = [];

  SEGMENTS.forEach((s, i) => {
    if (i === rule.risk) nodes.push(<div key={`gate-${i}`} className="gate" data-label={t("risk")} title={t("riskPasses")} />);
    const cost = (input.costs[s.id] ?? 0) + (s.id === "S9" ? duty + vat : 0);
    nodes.push(
      <div key={s.id} className={"node " + (rule.pay[i] === "S" ? "seller" : "buyer")} title={s.full[lang]}>
        <span className="sid">{s.id}</span>
        <span className="lab">{s.short[lang]}</span>
        <span className="cost">{eur(cost, lang, 0)}</span>
      </div>,
    );
  });
  if (rule.risk >= SEGMENTS.length) nodes.push(<div key="gate-end" className="gate" data-label={t("risk")} title={t("riskPasses")} />);

  return (
    <>
      <div className="legend">
        <span><i className="dot seller" /> {t("paysSeller")}</span>
        <span><i className="dot buyer" /> {t("paysBuyer")}</span>
        <span><i className="dot risk" /> {t("riskPasses")}</span>
      </div>
      <div className="chain-scroll">
        <div className="chain">{nodes}</div>
      </div>
      <p className="hint">
        {t("chainNote", rule.code, rule.riskPoint[lang])}
        {rule.insMandatory ? t("insNote", rule.insMandatory) : ""}
      </p>
    </>
  );
}
