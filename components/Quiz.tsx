"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { QUIZ } from "@/lib/content/quiz";
import { drawRound, type RoundQuestion } from "@/lib/quizRound";
import SectionHead from "./SectionHead";

const ROUND_SIZE = 12;

export default function Quiz() {
  const { t, lang } = useLang();
  const [round, setRound] = useState<RoundQuestion[]>([]);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const seen = useRef<Set<number>>(new Set());

  const newRound = useCallback(() => {
    const next = drawRound(QUIZ, ROUND_SIZE, seen.current);
    next.forEach((q) => seen.current.add(q.source));
    setRound(next);
    setPicked({});
  }, []);

  // Draw on the client only, so the static HTML and the first render match.
  useEffect(() => newRound(), [newRound]);

  const ok = round.filter((q, i) => picked[i] === q.answer).length;

  return (
    <section>
      <SectionHead eyebrow={t("quizEyebrow")} title={t("quizTitle")} lead={t("quizLead", QUIZ.length, ROUND_SIZE)} />
      <div className="toolbar">
        <span className="score">{t("quizScore", ok, round.length)}</span>
        <button type="button" className="secondary" onClick={newRound}>{t("quizNewRound")}</button>
      </div>
      <ol className="quiz">
        {round.map((q, i) => {
          const chosen = picked[i];
          const answered = chosen !== undefined;
          return (
            <li key={q.source} className="panel">
              <h3>{i + 1}. {q.q[lang]}</h3>
              <div className="quiz-options">
                {q.options.map((o, j) => {
                  const state = !answered ? "" : j === q.answer ? " right" : j === chosen ? " wrong" : "";
                  return (
                    <button key={j} type="button" className={"opt" + state} disabled={answered} aria-pressed={chosen === j} onClick={() => setPicked((p) => ({ ...p, [i]: j }))}>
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
