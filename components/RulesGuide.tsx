"use client";

import { useLang } from "@/lib/i18n";
import { RULES } from "@/lib/incoterms";
import SectionHead from "./SectionHead";

export default function RulesGuide() {
  const { t, lang } = useLang();
  const ordered = [...RULES].sort((a, b) => a.level - b.level);
  return (
    <section>
      <SectionHead eyebrow={t("rulesEyebrow")} title={t("rulesTitle")} lead={t("rulesLead")} />
      <div className="cards">
        {ordered.map((r) => (
          <div className="card" key={r.code}>
            <h3 className="code">{r.code}</h3>
            <div className="card-sub">{r.name}</div>
            <p>{r.plain[lang]}</p>
            <div className="card-meta">
              <span className="pill muted">{r.mode === "sea" ? t("seaOnly") : t("anyMode")}</span>
              {r.insMandatory && <span className="pill">{t("insMandatory")}: {r.insMandatory}</span>}
            </div>
            <div className="card-foot">
              {t("riskLabel")}: <span className="risk-text">{r.riskPoint[lang]}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
