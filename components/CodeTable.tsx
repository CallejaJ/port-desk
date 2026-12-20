"use client";

import { useLang } from "@/lib/i18n";
import type { CodeRow } from "@/lib/content/procedures";

/** Two-column table of codes and their meaning. */
export default function CodeTable({ title, rows }: { title: string; rows: CodeRow[] }) {
  const { t, lang } = useLang();
  return (
    <div className="panel">
      <h2>{title}</h2>
      <table className="data">
        <thead><tr><th>{t("code")}</th><th>{t("use")}</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.code}><td className="code nowrap">{r.code}</td><td>{r.text[lang]}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
