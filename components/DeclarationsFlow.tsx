"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { DATA_SETS, DECLARATION_SOURCES, ENS_DEADLINES, EXPORT_FLOW, IMPORT_FLOW, type FlowStep } from "@/lib/content/declarations";
import SectionHead from "./SectionHead";
import SourceList from "./SourceList";
import ProcessDiagram from "./ProcessDiagram";
import { IMPORT_TRANSIT } from "@/lib/content/importTransit";

function Steps({ steps }: { steps: FlowStep[] }) {
  const { t, lang } = useLang();
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={s.id} className="step">
          <span className="step-num">{i + 1}</span>
          <div className="step-body">
            <h3>{s.title[lang]}</h3>
            <p>{s.what[lang]}</p>
            <dl className="step-meta">
              <div><dt>{t("who")}</dt><dd>{s.who[lang]}</dd></div>
              <div><dt>{t("when")}</dt><dd>{s.when[lang]}</dd></div>
              <div><dt>{t("system")}</dt><dd className="code">{s.system}</dd></div>
              <div><dt>{t("legal")}</dt><dd>{s.legal}</dd></div>
            </dl>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function DeclarationsFlow() {
  const { t, lang } = useLang();
  const [dir, setDir] = useState<"import" | "export" | "diagram">("import");
  return (
    <section>
      <SectionHead eyebrow={t("flowEyebrow")} title={t("flowTitle")} lead={t("flowLead")} />
      <div className="toolbar">
        <div className="seg" role="group">
          <button type="button" aria-pressed={dir === "import"} onClick={() => setDir("import")}>{t("importFlow")}</button>
          <button type="button" aria-pressed={dir === "export"} onClick={() => setDir("export")}>{t("exportFlow")}</button>
          <button type="button" aria-pressed={dir === "diagram"} onClick={() => setDir("diagram")}>{t("transitFlow")}</button>
        </div>
      </div>
      {dir === "diagram" ? (
        <figure className="panel pc-figure">
          <ProcessDiagram phases={IMPORT_TRANSIT} label={t("itTitle")} fork orLabel={t("itOr")} />
          <figcaption className="pc-note">{t("itNote")}</figcaption>
        </figure>
      ) : (
      <div className="grid">
        <div className="panel">
          <Steps steps={dir === "import" ? IMPORT_FLOW : EXPORT_FLOW} />
        </div>
        <div className="stack">
          <div className="panel">
            <h2>{t("ensDeadlines")}</h2>
            <table className="data">
              <thead><tr><th>{t("mode")}</th><th>{t("deadline")}</th></tr></thead>
              <tbody>
                {ENS_DEADLINES.map((d) => (
                  <tr key={d.mode.en}><td><b>{d.mode[lang]}</b></td><td>{d.deadline[lang]}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="alert">{t("tsdCallout")}</div>
          </div>
          <div className="panel">
            <h2>{t("dataSets")}</h2>
            <table className="data">
              <thead><tr><th>{t("code")}</th><th>{t("use")}</th></tr></thead>
              <tbody>
                {DATA_SETS.map((d) => (
                  <tr key={d.code}><td className="code">{d.code}</td><td>{d.use[lang]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      )}
      <SourceList sources={DECLARATION_SOURCES} />
    </section>
  );
}
