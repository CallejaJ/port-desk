"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { GLOSSARY } from "@/lib/content/glossary";
import SectionHead from "./SectionHead";

export default function Glossary() {
  const { t, lang } = useLang();
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const items = GLOSSARY.filter((g) => !needle || g.term.toLowerCase().includes(needle) || g.def[lang].toLowerCase().includes(needle));
  return (
    <section>
      <SectionHead eyebrow={t("gloEyebrow")} title={t("gloTitle")} lead={t("gloLead")} />
      <div className="field search">
        <label htmlFor="glo">{t("gloSearch")}</label>
        <input id="glo" type="text" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {items.length === 0 ? (
        <div className="alert">{t("gloEmpty")}</div>
      ) : (
        <dl className="glossary">
          {items.map((g) => (
            <div key={g.term} className="glo-item">
              <dt className="code">{g.term}</dt>
              <dd>{g.def[lang]}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
