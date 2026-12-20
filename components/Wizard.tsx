"use client";

import { useMemo, useState } from "react";
import { useLang, type Key } from "@/lib/i18n";
import { recommend, type WizardAnswers } from "@/lib/incoterms";
import SectionHead from "./SectionHead";
import type { Mode } from "./Workspace";

interface Question {
  key: keyof WizardAnswers;
  q: Key;
  hint: Key;
  opts: { v: string; b: Key; s: Key }[];
}

const QUESTIONS: Question[] = [
  { key: "transport", q: "q1", hint: "q1h", opts: [
    { v: "multi", b: "q1multi", s: "q1multiS" },
    { v: "sea", b: "q1sea", s: "q1seaS" },
    { v: "air", b: "q1air", s: "q1airS" },
    { v: "road", b: "q1road", s: "q1roadS" },
  ] },
  { key: "carriage", q: "q2", hint: "q2h", opts: [
    { v: "buyer", b: "q2buyer", s: "q2buyerS" },
    { v: "seller", b: "q2seller", s: "q2sellerS" },
    { v: "any", b: "q2any", s: "q2anyS" },
  ] },
  { key: "responsibility", q: "q3", hint: "q3h", opts: [
    { v: "min", b: "q3min", s: "q3minS" },
    { v: "onboard", b: "q3onboard", s: "q3onboardS" },
    { v: "paidto", b: "q3paid", s: "q3paidS" },
    { v: "destination", b: "q3dest", s: "q3destS" },
  ] },
  { key: "import", q: "q4", hint: "q4h", opts: [
    { v: "buyer", b: "q4buyer", s: "q4buyerS" },
    { v: "seller", b: "q4seller", s: "q4sellerS" },
  ] },
];

export default function Wizard({ onCompare, onMode }: { onCompare: (codes: string[]) => void; onMode: (m: Mode) => void }) {
  const { t, lang } = useLang();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<WizardAnswers>({});
  const done = step >= QUESTIONS.length;
  const ranked = useMemo(() => (done ? recommend(answers).slice(0, 3) : []), [done, answers]);
  const q = QUESTIONS[Math.min(step, QUESTIONS.length - 1)];

  function pick(v: string) {
    setAnswers((a) => ({ ...a, [q.key]: v }));
    if (q.key === "transport") onMode(v as Mode);
  }

  return (
    <section>
      <SectionHead eyebrow={t("wizEyebrow")} title={t("wizTitle")} lead={t("wizLead")} />
      <div className="progress" aria-hidden>
        {QUESTIONS.map((_, i) => (
          <i key={i} className={i < step || done ? "on" : ""} />
        ))}
      </div>
      <div className="panel">
        {!done ? (
          <>
            <h2>{t(q.q)}</h2>
            <p className="panel-sub">{t(q.hint)}</p>
            <div className="options">
              {q.opts.map((o) => (
                <button key={o.v} type="button" className="opt" aria-pressed={answers[q.key] === o.v} onClick={() => pick(o.v)}>
                  <b>{t(o.b)}</b>
                  <small>{t(o.s)}</small>
                </button>
              ))}
            </div>
            <div className="nav-row">
              <button type="button" className="secondary" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
                {t("wizBack")}
              </button>
              <button type="button" className="primary" disabled={!answers[q.key]} onClick={() => setStep((s) => s + 1)}>
                <span className="btn-content">{step === QUESTIONS.length - 1 ? t("wizSee") : t("wizNext")}</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="eyebrow">{t("wizResult")}</div>
            <h2 className="result-title">{t("wizBest", ranked[0].rule.code)}</h2>
            <p className="panel-sub">{t("wizHint")}</p>
            <div className="cards">
              {ranked.map((x, i) => (
                <div key={x.rule.code} className={"card" + (i === 0 ? " best" : "")}>
                  <span className={"pill" + (i === 0 ? "" : " muted")}>{i === 0 ? t("wizRecommended") : t("wizAlternative")}</span>
                  <h3 className="code">{x.rule.code}</h3>
                  <div className="card-sub">{x.rule.name}</div>
                  <p>{x.rule.plain[lang]}</p>
                </div>
              ))}
            </div>
            <div className="nav-row">
              <button type="button" className="secondary" onClick={() => { setStep(0); setAnswers({}); }}>
                {t("wizRestart")}
              </button>
              <button type="button" className="primary" onClick={() => onCompare(ranked.map((x) => x.rule.code))}>
                <span className="btn-content">{t("wizCompare")}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
