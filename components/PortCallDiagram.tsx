"use client";

import { useLang } from "@/lib/i18n";
import { PORT_CALL } from "@/lib/content/portCall";
import SectionHead from "./SectionHead";

const BOX_H = 54;
const GAP = 10;
const HEAD_H = 64;

type Layout = { width: number; colW: number; pad: number; vertical: boolean };

/** One rendering of the diagram: three columns on wide screens, one stacked column on phones. */
function Diagram({ layout, label }: { layout: Layout; label: string }) {
  const { lang } = useLang();
  const { width, colW, pad, vertical } = layout;
  let n = 0;
  let y = pad;
  const phases = PORT_CALL.map((p, i) => {
    const x = vertical ? pad : pad + i * (colW + 40);
    const top = vertical ? y : pad;
    const steps = p.steps.map((s, j) => ({ ...s, n: ++n, y: top + HEAD_H + 14 + j * (BOX_H + GAP) }));
    const bottom = top + HEAD_H + 14 + p.steps.length * (BOX_H + GAP);
    if (vertical) y = bottom + 24;
    return { ...p, i, x, top, steps, bottom };
  });
  const height = Math.max(...phases.map((p) => p.bottom)) + pad - GAP;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className={"pc " + (vertical ? "pc-narrow" : "pc-wide")}>
      <defs>
        <marker id={`pc-arrow-${vertical ? "v" : "h"}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="pc-arrowhead" />
        </marker>
      </defs>
      {phases.map((p) => (
        <g key={p.i}>
          {!vertical && p.i < phases.length - 1 && (
            <line x1={p.x + colW + 4} y1={p.top + HEAD_H / 2} x2={p.x + colW + 36} y2={p.top + HEAD_H / 2} className="pc-link" markerEnd="url(#pc-arrow-h)" />
          )}
          {vertical && p.i > 0 && (
            <line x1={p.x + colW / 2} y1={p.top - 22} x2={p.x + colW / 2} y2={p.top - 3} className="pc-link" markerEnd="url(#pc-arrow-v)" />
          )}
          <rect x={p.x} y={p.top} width={colW} height={HEAD_H} rx="12" className="pc-head" />
          <circle cx={p.x + 30} cy={p.top + HEAD_H / 2} r="15" className="pc-num" />
          <text x={p.x + 30} y={p.top + HEAD_H / 2 + 5} textAnchor="middle" className="pc-num-text">
            {p.i + 1}
          </text>
          <text x={p.x + 56} y={p.top + 28} className="pc-title">
            {p.title[lang]}
          </text>
          <text x={p.x + 56} y={p.top + 47} className="pc-where">
            {p.where[lang]}
          </text>
          <line x1={p.x + 22} y1={p.top + HEAD_H} x2={p.x + 22} y2={p.steps[p.steps.length - 1].y + BOX_H / 2} className="pc-rail" />
          {p.steps.map((s) => (
            <g key={s.n}>
              <circle cx={p.x + 22} cy={s.y + BOX_H / 2} r="4" className="pc-dot" />
              <rect x={p.x + 40} y={s.y} width={colW - 40} height={BOX_H} rx="10" className="pc-box" />
              <text x={p.x + 56} y={s.y + 23} className="pc-label">
                {s.label[lang]}
              </text>
              <text x={p.x + 56} y={s.y + 41} className="pc-who">
                {s.who[lang]}
              </text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function PortCallDiagram() {
  const { t } = useLang();
  return (
    <section>
      <SectionHead eyebrow={t("pcEyebrow")} title={t("pcTitle")} lead={t("pcLead")} />
      <figure className="panel pc-figure">
        <Diagram layout={{ width: 1200, colW: 360, pad: 20, vertical: false }} label={t("pcTitle")} />
        <Diagram layout={{ width: 380, colW: 340, pad: 20, vertical: true }} label={t("pcTitle")} />
        <figcaption className="pc-note">{t("pcNote")}</figcaption>
      </figure>
    </section>
  );
}
