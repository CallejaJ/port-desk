"use client";

import { useLang } from "@/lib/i18n";
import { PORT_CALL } from "@/lib/content/portCall";
import SectionHead from "./SectionHead";
import ProcessDiagram from "./ProcessDiagram";

export default function PortCallDiagram() {
  const { t } = useLang();
  return (
    <section>
      <SectionHead eyebrow={t("pcEyebrow")} title={t("pcTitle")} lead={t("pcLead")} />
      <figure className="panel pc-figure">
        <ProcessDiagram phases={PORT_CALL} label={t("pcTitle")} />
        <figcaption className="pc-note">{t("pcNote")}</figcaption>
      </figure>
    </section>
  );
}
