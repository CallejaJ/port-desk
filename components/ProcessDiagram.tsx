"use client";

import { useId } from "react";
import { useLang } from "@/lib/i18n";
import type { ProcessPhase } from "@/lib/types";

const BOX_H = 54;
const GAP = 10;
const HEAD_H = 64;

type Layout = { width: number; colW: number; pad: number; vertical: boolean };

interface Props {
  phases: ProcessPhase[];
  label: string;
  /** The last phase is an alternative to the one before it, both starting from the first. */
  fork?: boolean;
  /** Word drawn between the two alternatives on phones ("or"). */
  orLabel?: string;
}

/** One rendering of the diagram: one column per phase on wide screens, stacked on phones. */
function Diagram({ phases: data, label, fork, orLabel, layout }: Props & { layout: Layout }) {
  const { lang } = useLang();
  const uid = useId().replace(/:/g, "");
  const { width, colW, pad, vertical } = layout;
  const forkTop = fork && !vertical ? 46 : 0;
  let n = 0;
  let y = pad;
  const phases = data.map((p, i) => {
    const x = vertical ? pad : pad + i * (colW + 40);
    const top = vertical ? y : pad + forkTop;
    const steps = p.steps.map((s, j) => ({ ...s, n: ++n, y: top + HEAD_H + 14 + j * (BOX_H + GAP) }));
    const bottom = top + HEAD_H + 14 + p.steps.length * (BOX_H + GAP);
    if (vertical) y = bottom + 24;
    return { ...p, i, x, top, steps, bottom };
  });
  const height = Math.max(...phases.map((p) => p.bottom)) + pad - GAP;
  const last = phases.length - 1;
  const arrow = `url(#pc-arrow-${uid})`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className={"pc " + (vertical ? "pc-narrow" : "pc-wide")}>
      <defs>
        <marker id={`pc-arrow-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="pc-arrowhead" />
        </marker>
      </defs>
      {fork && !vertical && (
        <path
          d={`M${phases[0].x + colW / 2},${phases[0].top - 2} V${pad + 8} H${phases[last].x + colW / 2} V${phases[last].top - 4}`}
          className="pc-link pc-fork"
          markerEnd={arrow}
        />
      )}
      {phases.map((p) => {
        const isAlt = fork && p.i === last;
        return (
          <g key={p.i}>
            {!vertical && p.i < last && !(fork && p.i === last - 1) && (
              <line x1={p.x + colW + 4} y1={p.top + HEAD_H / 2} x2={p.x + colW + 36} y2={p.top + HEAD_H / 2} className="pc-link" markerEnd={arrow} />
            )}
            {vertical && p.i > 0 && !isAlt && (
              <line x1={p.x + colW / 2} y1={p.top - 22} x2={p.x + colW / 2} y2={p.top - 3} className="pc-link" markerEnd={arrow} />
            )}
            {vertical && isAlt && (
              <text x={p.x + colW / 2} y={p.top - 7} textAnchor="middle" className="pc-or">
                {orLabel}
              </text>
            )}
            <rect x={p.x} y={p.top} width={colW} height={HEAD_H} rx="12" className={"pc-head" + (isAlt ? " pc-head-alt" : "")} />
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
        );
      })}
    </svg>
  );
}

/** Process diagram with a wide layout and a stacked phone layout, switched by CSS. */
export default function ProcessDiagram(props: Props) {
  const cols = props.phases.length;
  const colW = 360;
  return (
    <>
      <Diagram {...props} layout={{ width: 40 + cols * colW + (cols - 1) * 40, colW, pad: 20, vertical: false }} />
      <Diagram {...props} layout={{ width: 380, colW: 340, pad: 20, vertical: true }} />
    </>
  );
}
