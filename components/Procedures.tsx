"use client";

import { useLang } from "@/lib/i18n";
import { CONCEPTS, DOCUMENT_CODES, PROCEDURE_CODES, PROCEDURE_SOURCES } from "@/lib/content/procedures";
import SectionHead from "./SectionHead";
import SourceList from "./SourceList";
import CodeTable from "./CodeTable";

export default function Procedures() {
  const { t, lang } = useLang();
  return (
    <section>
      <SectionHead eyebrow={t("procEyebrow")} title={t("procTitle")} lead={t("procLead")} />
      <div className="panel">
        <h2>{t("concepts")}</h2>
        <div className="cards">
          {CONCEPTS.map((c) => (
            <div className="card" key={c.term.en}>
              <h3>{c.term[lang]}</h3>
              <p>{c.text[lang]}</p>
              <div className="card-foot">{t("legal")}: {c.legal}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid">
        <CodeTable title={t("procCodes")} rows={PROCEDURE_CODES} />
        <CodeTable title={t("docCodes")} rows={DOCUMENT_CODES} />
      </div>
      <SourceList sources={PROCEDURE_SOURCES} />
    </section>
  );
}
