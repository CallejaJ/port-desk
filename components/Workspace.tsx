"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useLang, type Key } from "@/lib/i18n";
import { DEFAULT_COSTS, type Costs, type WizardAnswers } from "@/lib/incoterms";
import { CONTENT_REVIEWED } from "@/lib/site";
import { longDate } from "@/lib/format";
import Wizard from "./Wizard";
import Comparator from "./Comparator";
import RulesGuide from "./RulesGuide";
import DutyCalculator from "./DutyCalculator";
import DeclarationsFlow from "./DeclarationsFlow";
import TaricExplorer from "./TaricExplorer";
import Procedures from "./Procedures";
import Updates from "./Updates";
import Glossary from "./Glossary";
import Quiz from "./Quiz";
import FuelCalculator from "./FuelCalculator";

type TabId = "wizard" | "compare" | "rules" | "calculator" | "flow" | "taric" | "procedures" | "updates" | "glossary" | "quiz" | "fuel";

const GROUPS: { label: Key; tabs: { id: TabId; label: Key }[] }[] = [
  { label: "groupIncoterms", tabs: [{ id: "wizard", label: "tabWizard" }, { id: "compare", label: "tabCompare" }, { id: "rules", label: "tabRules" }] },
  {
    label: "groupCustoms",
    tabs: [
      { id: "calculator", label: "tabCalculator" },
      { id: "flow", label: "tabFlow" },
      { id: "taric", label: "tabTaric" },
      { id: "procedures", label: "tabProcedures" },
      { id: "updates", label: "tabUpdates" },
    ],
  },
  { label: "groupTransport", tabs: [{ id: "fuel", label: "tabFuel" }] },
  { label: "groupLearn", tabs: [{ id: "glossary", label: "tabGlossary" }, { id: "quiz", label: "tabQuiz" }] },
];
const ALL_TABS = GROUPS.flatMap((g) => g.tabs.map((t) => t.id));

export type Mode = NonNullable<WizardAnswers["transport"]>;

/** Shipment shared between the wizard and the comparator. */
export interface ShipmentState {
  value: number;
  duty: number;
  vat: number;
  costs: Costs;
  mode: Mode;
}

export default function Workspace() {
  const { t, lang } = useLang();
  const [tab, setTab] = useState<TabId>("wizard");
  const [shipment, setShipment] = useState<ShipmentState>({ value: 20000, duty: 4, vat: 21, costs: { ...DEFAULT_COSTS }, mode: "sea" });
  const [selected, setSelected] = useState<string[]>(["EXW", "FCA", "CIF", "DAP", "DDP"]);

  // Deep links: #calculator, #taric, ... keep the active tab in the URL.
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as TabId;
      if (ALL_TABS.includes(h)) setTab(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  function go(id: TabId) {
    setTab(id);
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <>
      <nav className="tabs" aria-label={t("sections")}>
        {GROUPS.map((g) => (
          <div className="tab-group" key={g.label}>
            <span className="tab-group-label">{t(g.label)}</span>
            <div className="tab-row" role="tablist">
              {g.tabs.map((x) => (
                <button key={x.id} type="button" role="tab" aria-selected={tab === x.id} className="tab" onClick={() => go(x.id)}>
                  {tab === x.id && (
                    <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: "spring", stiffness: 500, damping: 35 }} />
                  )}
                  <span className="tab-text">{t(x.label)}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <motion.div key={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        {tab === "wizard" && (
          <Wizard
            onMode={(mode) => setShipment((s) => ({ ...s, mode }))}
            onCompare={(codes) => {
              setSelected(codes);
              go("compare");
            }}
          />
        )}
        {tab === "compare" && <Comparator shipment={shipment} setShipment={setShipment} selected={selected} setSelected={setSelected} />}
        {tab === "rules" && <RulesGuide />}
        {tab === "calculator" && <DutyCalculator />}
        {tab === "flow" && <DeclarationsFlow />}
        {tab === "taric" && <TaricExplorer />}
        {tab === "procedures" && <Procedures />}
        {tab === "updates" && <Updates />}
        {tab === "fuel" && <FuelCalculator />}
        {tab === "glossary" && <Glossary />}
        {tab === "quiz" && <Quiz />}
      </motion.div>

      <div className="alert disclaimer">
        <span>
          {t("disclaimer")} {t("reviewed", longDate(CONTENT_REVIEWED, lang))}
        </span>
      </div>
    </>
  );
}
