"use client";

import { useLang } from "@/lib/i18n";
import type { Source } from "@/lib/types";

/** Links to the official sources behind a section. */
export default function SourceList({ sources }: { sources: Source[] }) {
  const { t } = useLang();
  return (
    <div className="sources">
      <span className="sources-label">{t("sources")}:</span>
      {sources.map((s) => (
        <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
          {s.label}
        </a>
      ))}
    </div>
  );
}
