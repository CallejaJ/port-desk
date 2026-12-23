"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLang, type Key } from "@/lib/i18n";
import { parsePath } from "@/lib/sections";

/** localStorage key: present once the tour was finished or skipped. */
export const TOUR_KEY = "pd_tour_done";
/** Global event that starts the tour from any button. */
export const TOUR_EVENT = "portdesk:start-tour";
/** Event the workspace listens to so each step can open its section. */
export const TOUR_TAB_EVENT = "portdesk:tour-tab";

type Step = {
  /** data-tour value of the element to highlight. Without it the card is centred. */
  target?: string;
  /** Section (id) the workspace opens before the step is shown. */
  tab?: string;
  title: Key;
  body: Key;
};

const STEPS: Step[] = [
  { title: "tourWelcomeTitle", body: "tourWelcomeBody" },
  { target: "areas", tab: "wizard", title: "tourAreasTitle", body: "tourAreasBody" },
  { target: "sections", tab: "wizard", title: "tourSectionsTitle", body: "tourSectionsBody" },
  { target: "section-head", tab: "wizard", title: "tourWizardTitle", body: "tourWizardBody" },
  { target: "section-head", tab: "compare", title: "tourCompareTitle", body: "tourCompareBody" },
  { target: "section-head", tab: "calculator", title: "tourCalculatorTitle", body: "tourCalculatorBody" },
  { target: "section-head", tab: "flow", title: "tourFlowTitle", body: "tourFlowBody" },
  { target: "section-head", tab: "taric", title: "tourTaricTitle", body: "tourTaricBody" },
  { target: "section-head", tab: "updates", title: "tourUpdatesTitle", body: "tourUpdatesBody" },
  { target: "section-head", tab: "fuel", title: "tourFuelTitle", body: "tourFuelBody" },
  { target: "section-head", tab: "glossary", title: "tourLearnTitle", body: "tourLearnBody" },
  { target: "settings", title: "tourSettingsTitle", body: "tourSettingsBody" },
  { target: "help", title: "tourHelpTitle", body: "tourHelpBody" },
];

type Rect = { top: number; left: number; width: number; height: number };

const PAD = 8; // spotlight padding around the element
const GAP = 12; // gap between spotlight and card
const CARD_W = 340;
const EDGE = 12; // card margin from the screen edge
/** Below this width the card is docked full width at the bottom. */
const COMPACT_MAX = 640;

const isCompact = () => window.innerWidth <= COMPACT_MAX;

/** Bottom edge of the sticky header, which covers the top of the page. */
function headerBottom(): number {
  return document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
}

/** Viewport rectangle around every visible element with that data-tour value. */
function targetRect(name: string): Rect | null {
  const els = Array.from(document.querySelectorAll<HTMLElement>(`[data-tour="${name}"]`));
  let top = Infinity,
    left = Infinity,
    right = -Infinity,
    bottom = -Infinity;
  for (const el of els) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    top = Math.min(top, r.top);
    left = Math.min(left, r.left);
    right = Math.max(right, r.right);
    bottom = Math.max(bottom, r.bottom);
  }
  if (!isFinite(top)) return null;
  return { top: top - PAD, left: left - PAD, width: right - left + PAD * 2, height: bottom - top + PAD * 2 };
}

function firstTarget(name: string): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[data-tour="${name}"]`);
}

function openTab(tab: string) {
  window.dispatchEvent(new CustomEvent(TOUR_TAB_EVENT, { detail: { tab } }));
}

/**
 * Guided tour: highlights each area of the app with a spotlight and an
 * explanatory card. It opens on the first visit (localStorage) and can be
 * started again from the "?" button in the header. Same behaviour and
 * styles as the MontaPlan tour.
 */
export default function GuidedTour() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<Rect | null>(null);
  const [cardPos, setCardPos] = useState<{ top: number; left: number } | null>(null);
  // Mobile: card docked at the bottom (or at the top if it would cover the spotlight).
  const [dock, setDock] = useState<"bottom" | "top" | null>(null);
  // While true the spotlight glides from one step to the next.
  const [glide, setGlide] = useState(false);
  // Step whose card is already placed: until it matches `index` the card is
  // hidden, so it never slides across the screen with the new step's text.
  const [shownIndex, setShownIndex] = useState(-1);
  const cardRef = useRef<HTMLDivElement>(null);
  // Step already placed (scroll finished). Until then the docked card keeps
  // its side, so it does not jump up and down while the page scrolls.
  const settledRef = useRef(-1);
  // Section open when the tour started, restored when it ends.
  const returnTo = useRef<string>("");

  const step = STEPS[index];
  const last = index === STEPS.length - 1;

  const start = useCallback(() => {
    returnTo.current = parsePath(window.location.pathname)?.section ?? "";
    setIndex(0);
    setOpen(true);
  }, []);

  const finish = useCallback(() => {
    setOpen(false);
    if (returnTo.current) openTab(returnTo.current);
    try {
      localStorage.setItem(TOUR_KEY, "1");
    } catch {}
  }, []);

  // First visit: start on its own once the page has settled.
  useEffect(() => {
    let done = false;
    try {
      done = localStorage.getItem(TOUR_KEY) === "1";
    } catch {}
    if (done) return;
    const id = window.setTimeout(start, 600);
    return () => window.clearTimeout(id);
  }, [start]);

  // Start again from the help button.
  useEffect(() => {
    window.addEventListener(TOUR_EVENT, start);
    return () => window.removeEventListener(TOUR_EVENT, start);
  }, [start]);

  // Open the section of the step before measuring it.
  useEffect(() => {
    if (open && step.tab) openTab(step.tab);
  }, [open, step]);

  // On each step, scroll the element into view only if it is not fully
  // visible, and show the card once scrolling has stopped. On mobile the
  // usable gap is what is left between the header and the docked card.
  useEffect(() => {
    if (!open) return;
    const target = step.target;
    const timers: number[] = [];
    setGlide(true);
    timers.push(
      window.setTimeout(() => {
        const reveal = () => {
          settledRef.current = index;
          measure();
          setShownIndex(index);
          timers.push(window.setTimeout(() => setGlide(false), 320));
        };
        const el = target ? firstTarget(target) : null;
        const headerEl = document.querySelector(".site-header");
        if (!el || headerEl?.contains(el)) return reveal(); // the header is always visible
        const r = target ? targetRect(target) : null;
        if (!r) return reveal();
        const vh = window.innerHeight;
        const top = headerBottom() + PAD;
        const cardH = cardRef.current?.offsetHeight ?? 220;
        const bottom = isCompact() ? vh - cardH - EDGE - GAP : vh - PAD;
        if (r.top >= top && r.top + r.height <= bottom) return reveal();
        // Centre the spotlight in the free gap; if it does not fit, align its top.
        const room = bottom - top;
        const delta = r.height <= room ? r.top - (top + (room - r.height) / 2) : r.top - top;
        const maxY = document.documentElement.scrollHeight - vh;
        const y = Math.max(0, Math.min(maxY, window.scrollY + delta));
        if (Math.abs(y - window.scrollY) < 2) return reveal();
        window.scrollTo({ top: y, behavior: "smooth" });
        // Wait for smooth scrolling to stop (1.2 s at most).
        let lastY = -1;
        let still = 0;
        const started = Date.now();
        const check = () => {
          const cur = window.scrollY;
          still = cur === lastY ? still + 1 : 0;
          lastY = cur;
          if (still >= 2 || Date.now() - started > 1200) reveal();
          else timers.push(window.setTimeout(check, 50));
        };
        timers.push(window.setTimeout(check, 100));
      }, 120)
    );
    return () => {
      settledRef.current = -1;
      timers.forEach((id) => window.clearTimeout(id));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index]);

  // Recompute spotlight and card position (also on scroll and resize).
  const measure = useCallback(() => {
    if (!open) return;
    const r = step.target ? targetRect(step.target) : null;
    setRect(r);
    const card = cardRef.current;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cw = Math.min(CARD_W, vw - 24);
    const ch = card?.offsetHeight ?? 200;
    if (!r) {
      setDock(null);
      setCardPos({ top: Math.max(EDGE, (vh - ch) / 2), left: (vw - cw) / 2 });
      return;
    }
    if (isCompact()) {
      // Full width and always in the same place: only the text changes between
      // steps. It moves to the top only if it would cover the spotlight.
      const covered = r.top + r.height > vh - ch - EDGE - GAP / 2;
      const fitsAbove = r.top - GAP >= EDGE + ch;
      const side = covered && fitsAbove ? "top" : "bottom";
      setDock((prev) => (settledRef.current === index ? side : prev ?? "bottom"));
      setCardPos(null);
      return;
    }
    setDock(null);
    const clampLeft = (x: number) => Math.min(Math.max(12, x), vw - cw - 12);
    const clampTop = (y: number) => Math.min(Math.max(12, y), vh - ch - 12);
    let top: number;
    let left: number;
    if (r.top + r.height + GAP + ch <= vh - 12) {
      top = r.top + r.height + GAP; // below
      left = clampLeft(r.left);
    } else if (r.top - GAP - ch >= 12) {
      top = r.top - GAP - ch; // above
      left = clampLeft(r.left);
    } else if (r.left + r.width + GAP + cw <= vw - 12) {
      top = clampTop(r.top); // right
      left = r.left + r.width + GAP;
    } else if (r.left - GAP - cw >= 12) {
      top = clampTop(r.top); // left
      left = r.left - GAP - cw;
    } else {
      top = vh - ch - 12; // huge element: card at the bottom
      left = clampLeft((vw - cw) / 2);
    }
    setCardPos({ top, left });
  }, [open, step, index]);

  useLayoutEffect(() => {
    measure();
  }, [measure, t]);

  useEffect(() => {
    if (!open) return;
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    // Section changes and mount animations move the layout for a moment.
    const id = window.setInterval(measure, 250);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
      window.clearInterval(id);
    };
  }, [open, measure]);

  // Keyboard: Esc skips, arrows navigate. Focus on the card for screen readers.
  useEffect(() => {
    if (!open) return;
    cardRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
      else if (e.key === "ArrowRight") setIndex((i) => Math.min(i + 1, STEPS.length - 1));
      else if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, finish]);

  if (!open) return null;

  return (
    <div className="tour-root">
      {/* Layer that blocks clicks outside the card. */}
      <div className="tour-blocker" onClick={(e) => e.stopPropagation()} />
      {rect ? (
        <div
          className={"tour-spotlight" + (glide ? " glide" : "")}
          style={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }}
        />
      ) : (
        <div className="tour-dim" />
      )}
      <div
        ref={cardRef}
        className={"tour-card" + (dock ? " docked docked-" + dock : "") + (shownIndex === index || dock ? "" : " moving")}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-body"
        tabIndex={-1}
        style={
          dock
            ? undefined
            : {
                top: cardPos?.top ?? -9999,
                left: cardPos?.left ?? -9999,
                width: `min(${CARD_W}px, calc(100vw - 24px))`,
              }
        }
      >
        <div className="tour-progress" aria-hidden="true">
          {STEPS.map((_, i) => (
            <span key={i} className={"tour-dot" + (i === index ? " active" : i < index ? " done" : "")} />
          ))}
        </div>
        {/* The key restarts the text fade on every step. */}
        <div className="tour-text" key={index}>
          <p className="tour-count">{t("tourStepOf", index + 1, STEPS.length)}</p>
          <h2 id="tour-title">{t(step.title)}</h2>
          <p id="tour-body">{t(step.body)}</p>
        </div>
        <div className="tour-actions">
          {!last && (
            <button type="button" className="link tour-skip" onClick={finish}>
              {t("tourSkip")}
            </button>
          )}
          <span className="tour-spacer" />
          {index > 0 && (
            <button type="button" className="tour-prev" onClick={() => setIndex(index - 1)}>
              {t("tourPrev")}
            </button>
          )}
          <button type="button" className="primary tour-next" onClick={() => (last ? finish() : setIndex(index + 1))}>
            {last ? t("tourDone") : index === 0 ? t("tourStart") : t("tourNext")}
          </button>
        </div>
      </div>
    </div>
  );
}

/** "?" header button that starts the tour again. */
export function TourButton() {
  const { t } = useLang();
  return (
    <button
      type="button"
      className="theme-toggle tour-btn"
      data-tour="help"
      aria-label={t("tourRelaunch")}
      title={t("tourRelaunch")}
      onClick={() => window.dispatchEvent(new Event(TOUR_EVENT))}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
      </svg>
    </button>
  );
}
