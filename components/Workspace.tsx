"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useLang, type Key } from "@/lib/i18n";
import { DEFAULT_COSTS, type Costs, type WizardAnswers } from "@/lib/incoterms";
import { isSectionId, parsePath, pathFor, type SectionId } from "@/lib/sections";
import { pageSeo } from "@/lib/seo";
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
import PortCallDiagram from "./PortCallDiagram";
import { BookIcon, HandshakeIcon, StampIcon, TruckIcon } from "./icons";
import { TOUR_TAB_EVENT } from "./GuidedTour";

type Group = { id: string; label: Key; hint: Key; Icon: typeof TruckIcon; tabs: { id: SectionId; label: Key }[] };

const GROUPS: Group[] = [
  { id: "incoterms", label: "groupIncoterms", hint: "groupIncotermsHint", Icon: HandshakeIcon, tabs: [{ id: "wizard", label: "tabWizard" }, { id: "compare", label: "tabCompare" }, { id: "rules", label: "tabRules" }] },
  {
    id: "customs",
    label: "groupCustoms",
    hint: "groupCustomsHint",
    Icon: StampIcon,
    tabs: [
      { id: "calculator", label: "tabCalculator" },
      { id: "flow", label: "tabFlow" },
      { id: "taric", label: "tabTaric" },
      { id: "procedures", label: "tabProcedures" },
      { id: "updates", label: "tabUpdates" },
    ],
  },
  { id: "transport", label: "groupTransport", hint: "groupTransportHint", Icon: TruckIcon, tabs: [{ id: "portcall", label: "tabPortCall" }, { id: "fuel", label: "tabFuel" }] },
  { id: "learn", label: "groupLearn", hint: "groupLearnHint", Icon: BookIcon, tabs: [{ id: "glossary", label: "tabGlossary" }, { id: "quiz", label: "tabQuiz" }] },
];
const groupOf = (id: SectionId) => GROUPS.find((g) => g.tabs.some((x) => x.id === id)) ?? GROUPS[0];

export type Mode = NonNullable<WizardAnswers["transport"]>;

/** Shipment shared between the wizard and the comparator. */
export interface ShipmentState {
  value: number;
  duty: number;
  vat: number;
  costs: Costs;
  mode: Mode;
}

export default function Workspace({ section }: { section?: SectionId }) {
  const { t, lang } = useLang();
  const [tab, setTab] = useState<SectionId>(section ?? "wizard");
  const [shipment, setShipment] = useState<ShipmentState>({ value: 20000, duty: 4, vat: 21, costs: { ...DEFAULT_COSTS }, mode: "sea" });
  const [selected, setSelected] = useState<string[]>(["EXW", "FCA", "CIF", "DAP", "DDP"]);
  // Last section opened in each area, so switching areas returns to it.
  const [lastIn, setLastIn] = useState<Record<string, SectionId>>({});
  const active = groupOf(tab);

  // The address names the open section. Old #calculator, #taric, ... links move to it.
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      if (isSectionId(h)) go(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  // The guided tour opens the section of each step.
  useEffect(() => {
    const onTour = (e: Event) => {
      const id = (e as CustomEvent<{ tab: string }>).detail?.tab;
      if (isSectionId(id)) go(id);
    };
    window.addEventListener(TOUR_TAB_EVENT, onTour);
    return () => window.removeEventListener(TOUR_TAB_EVENT, onTour);
  }, []);

  // Changing section or language does not load a page, so the browser title follows here.
  const pathname = usePathname();
  useEffect(() => {
    const page = parsePath(pathname);
    if (page) document.title = pageSeo(page.lang, page.section).title;
  }, [pathname]);

  function go(id: SectionId) {
    setTab(id);
    setLastIn((m) => ({ ...m, [groupOf(id).id]: id }));
    // The language comes from the address: the listeners above keep the first render's `lang`.
    history.replaceState(null, "", pathFor(parsePath(window.location.pathname)?.lang ?? "en", id));
  }

  return (
    <>
      <nav className="nav" aria-label={t("sections")}>
        <div className="area-grid" role="group" aria-label={t("areas")} data-tour="areas">
          {GROUPS.map((g) => {
            const on = g.id === active.id;
            return (
              <button key={g.id} type="button" className="area-card" aria-pressed={on} onClick={() => go(lastIn[g.id] ?? g.tabs[0].id)}>
                <span className="area-icon">
                  <g.Icon size={20} />
                </span>
                <span className="area-text">
                  <b>{t(g.label)}</b>
                  <small>{t(g.hint)}</small>
                </span>
                <span className="area-count">{g.tabs.length}</span>
              </button>
            );
          })}
        </div>
        {active.tabs.length > 1 && (
          <div className="tab-row" role="tablist" aria-label={t(active.label)} data-tour="sections">
            {active.tabs.map((x) => (
              <button key={x.id} type="button" role="tab" aria-selected={tab === x.id} className="tab" onClick={() => go(x.id)}>
                {tab === x.id && (
                  <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: "spring", stiffness: 500, damping: 35 }} />
                )}
                <span className="tab-text">{t(x.label)}</span>
              </button>
            ))}
          </div>
        )}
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
        {tab === "portcall" && <PortCallDiagram />}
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
