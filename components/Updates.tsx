"use client";

import { useState } from "react";
import { useLang, type Key } from "@/lib/i18n";
import { UPDATES, type UpdateArea } from "@/lib/content/updates";
import { CONTENT_REVIEWED } from "@/lib/site";
import { longDate } from "@/lib/format";
import SectionHead from "./SectionHead";

const AREA_KEY: Record<UpdateArea, Key> = {
  ecommerce: "areaEcommerce", security: "areaSecurity", spain: "areaSpain", environment: "areaEnvironment", reform: "areaReform", agreements: "areaAgreements",
};

export default function Updates() {
  const { t, lang } = useLang();
  const [area, setArea] = useState<UpdateArea | "all">("all");
  const items = UPDATES.filter((u) => area === "all" || u.area === area);
  return (
    <section>
      <SectionHead eyebrow={t("updEyebrow")} title={t("updTitle")} lead={t("updLead")} />
      <div className="chips">
        <button type="button" className="chip" aria-pressed={area === "all"} onClick={() => setArea("all")}>{t("areaAll")}</button>
        {(Object.keys(AREA_KEY) as UpdateArea[]).map((a) => (
          <button key={a} type="button" className="chip" aria-pressed={area === a} onClick={() => setArea(a)}>{t(AREA_KEY[a])}</button>
        ))}
      </div>
      <ol className="timeline">
        {items.map((u) => (
          <li key={u.date + u.title.en} className={"panel tl-item" + (u.date > CONTENT_REVIEWED ? " future" : "")}>
            <div className="tl-date">
              <span className="code">{longDate(u.date, lang)}</span>
              <span className="pill muted">{t(AREA_KEY[u.area])}</span>
              {u.date > CONTENT_REVIEWED && <span className="pill">{t("upcoming")}</span>}
            </div>
            <h3>{u.title[lang]}</h3>
            <p>{u.impact[lang]}</p>
            <a href={u.source.url} target="_blank" rel="noopener noreferrer" className="source-link">{u.source.label}</a>
          </li>
        ))}
      </ol>
    </section>
  );
}
