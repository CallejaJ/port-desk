"use client";

import { useState } from "react";
import { useLang, type Key } from "@/lib/i18n";
import { HS_SECTIONS, parseTaric, taricUrl, type TaricError, type TaricLevel } from "@/lib/taric";
import { GIR, MEASURE_TYPES, PROCEDURE_SOURCES } from "@/lib/content/procedures";
import SectionHead from "./SectionHead";
import SourceList from "./SourceList";
import CodeTable from "./CodeTable";

const LEVEL_KEY: Record<TaricLevel, Key> = { chapter: "lvlChapter", heading: "lvlHeading", hs: "lvlHs", cn: "lvlCn", taric: "lvlTaric" };
const ERROR_KEY: Record<TaricError, Key> = {
  empty: "errEmpty", nonDigits: "errNonDigits", badLength: "errBadLength", badChapter: "errBadChapter", reservedChapter: "errReservedChapter",
};

export default function TaricExplorer() {
  const { t, lang } = useLang();
  const [raw, setRaw] = useState("8471 30 00 00");
  const res = parseTaric(raw);

  return (
    <section>
      <SectionHead eyebrow={t("taricEyebrow")} title={t("taricTitle")} lead={t("taricLead")} />
      <div className="grid">
        <div className="panel">
          <div className="field">
            <label htmlFor="taric">{t("taricInput")}</label>
            <input id="taric" type="text" inputMode="numeric" autoComplete="off" value={raw} onChange={(e) => setRaw(e.target.value)} />
          </div>
          {!res.ok && res.error && <div className={"alert" + (res.error === "empty" ? "" : " error")}>{t(ERROR_KEY[res.error])}</div>}
          {res.ok && (
            <>
              <p className="panel-sub">
                {res.section ? t("taricSection", res.section.roman, res.section.title[lang]) : t("taricSpecial")}
              </p>
              <ol className="levels">
                {res.parts.map((p) => (
                  <li key={p.level}>
                    <span className="code level-digits">
                      <span className="known">{p.digits}</span>
                      <span className="rest">{res.code.slice(p.digits.length).padEnd(10 - p.digits.length, "·").slice(0, 10 - p.digits.length)}</span>
                    </span>
                    <span>{t(LEVEL_KEY[p.level])}</span>
                  </li>
                ))}
              </ol>
              <div className="actions-row">
                <a className="button-link primary-link" href={taricUrl(res.code, lang)} target="_blank" rel="noopener noreferrer">
                  {t("taricOpen")}
                </a>
              </div>
            </>
          )}
        </div>
        <CodeTable title={t("girTitle")} rows={GIR} />
      </div>
      <div className="grid">
        <CodeTable title={t("measuresTitle")} rows={MEASURE_TYPES} />
        <div className="panel">
          <h2>{t("sectionsTitle")}</h2>
          <table className="data">
            <thead><tr><th>#</th><th>{t("chapters")}</th><th /></tr></thead>
            <tbody>
              {HS_SECTIONS.map((s) => (
                <tr key={s.roman}>
                  <td className="code">{s.roman}</td>
                  <td className="code nowrap">{String(s.from).padStart(2, "0")}{s.to !== s.from ? `-${String(s.to).padStart(2, "0")}` : ""}</td>
                  <td>{s.title[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <SourceList sources={PROCEDURE_SOURCES} />
    </section>
  );
}
