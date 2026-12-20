"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { QUIZ } from "@/lib/content/quiz";
import SectionHead from "./SectionHead";

export default function Quiz() {
  const { t, lang } = useLang();
  const [picked, setPicked] = useState<Record<number, number>>({});
  const ok = Object.entries(picked).filter(([i, v]) => QUIZ[Number(i)].answer === v).length;

  return (
    <section>
      <SectionHead eyebrow={t("quizEyebrow")} title={t("quizTitle")} lead={t("quizLead")} />
      <div className="toolbar">
        <span className="score">{t("quizScore", ok, QUIZ.length)}</span>
        <button type="button" className="secondary" onClick={() => setPicked({})}>{t("quizReset")}</button>
      </div>
      <ol className="quiz">
        {QUIZ.map((q, i) => {
          const chosen = picked[i];
          const answered = chosen !== undefined;
          return (
            <li key={i} className="panel">
              <h3>{i + 1}. {q.q[lang]}</h3>
              <div className="quiz-options">
                {q.options.map((o, j) => {
                  const state = !answered ? "" : j === q.answer ? " right" : j === chosen ? " wrong" : "";
                  return (
                    <button key={j} type="button" className={"opt" + state} disabled={answered} aria-pressed={chosen === j}
                      onClick={() => setPicked((p) => ({ ...p, [i]: j }))}>
                      {o[lang]}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div className={"alert" + (chosen === q.answer ? "" : " warn")}>
                  <span><b>{chosen === q.answer ? t("correct") : t("wrong")}.</b> {q.why[lang]}</span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
