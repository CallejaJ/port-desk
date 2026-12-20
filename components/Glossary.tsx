"use client";

import { useState } from "react";
import { useLang, type Key } from "@/lib/i18n";
import { GLOSSARY, GLOSSARY_CATEGORIES, type GlossaryCategory } from "@/lib/content/glossary";
import SectionHead from "./SectionHead";

const CAT_LABEL: Record<GlossaryCategory, Key> = {
  customs: "gloCatCustoms",
  port: "gloCatPort",
  transport: "gloCatTransport",
  trade: "gloCatTrade",
  tax: "gloCatTax",
};

export default function Glossary() {
  const { t, lang } = useLang();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<GlossaryCategory | "all">("all");
  const needle = q.trim().toLowerCase();
  const matches = (g: (typeof GLOSSARY)[number]) =>
    !needle || g.term.toLowerCase().includes(needle) || g.def[lang].toLowerCase().includes(needle);
  const found = GLOSSARY.filter(matches);
  const items = found.filter((g) => cat === "all" || g.cat === cat);
  const count = (c: GlossaryCategory) => found.filter((g) => g.cat === c).length;
  return (
    <section>
      <SectionHead eyebrow={t("gloEyebrow")} title={t("gloTitle")} lead={t("gloLead", GLOSSARY.length)} />
      <div className="field search">
        <label htmlFor="glo">{t("gloSearch")}</label>
        <input id="glo" type="text" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="toolbar">
        <div className="seg" role="group" aria-label={t("gloFilter")}>
          <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
            {t("gloCatAll")} <span className="seg-count">{found.length}</span>
          </button>
          {GLOSSARY_CATEGORIES.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {t(CAT_LABEL[c])} <span className="seg-count">{count(c)}</span>
            </button>
          ))}
        </div>
      </div>
      {items.length === 0 ? (
        <div className="alert">{t("gloEmpty")}</div>
      ) : (
        <dl className="glossary">
          {items.map((g) => (
            <div key={g.term} className="glo-item">
              <dt className="code">{g.term}</dt>
              <dd>{g.def[lang]}</dd>
              <span className="glo-cat">{t(CAT_LABEL[g.cat])}</span>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
