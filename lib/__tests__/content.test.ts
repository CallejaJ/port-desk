import { IMPORT_FLOW, EXPORT_FLOW, ENS_DEADLINES, DATA_SETS } from "../content/declarations";
import { PROCEDURE_CODES, CONCEPTS, GIR, MEASURE_TYPES, DOCUMENT_CODES } from "../content/procedures";
import { UPDATES } from "../content/updates";
import { GLOSSARY, GLOSSARY_CATEGORIES } from "../content/glossary";
import { QUIZ } from "../content/quiz";
import { STRINGS } from "../strings";
import type { L } from "../types";

const bilingual = (x: L) => x.en.trim().length > 0 && x.es.trim().length > 0;

describe("content integrity", () => {
  it("every flow step is bilingual and cites a legal basis", () => {
    for (const s of [...IMPORT_FLOW, ...EXPORT_FLOW]) {
      expect([s.title, s.who, s.when, s.what].every(bilingual)).toBe(true);
      expect(s.legal).toBeTruthy();
    }
  });
  it("covers ENS deadlines for sea, air, rail and road", () => {
    const modes = ENS_DEADLINES.map((d) => d.mode.en.toLowerCase()).join(" ");
    for (const m of ["sea", "air", "rail", "road"]) expect(modes).toContain(m);
  });
  it("data sets include H1 and H7", () => {
    expect(DATA_SETS.map((d) => d.code)).toEqual(expect.arrayContaining(["H1", "H7", "B1"]));
  });
  it("code tables have unique codes and bilingual text", () => {
    for (const table of [PROCEDURE_CODES, GIR, MEASURE_TYPES, DOCUMENT_CODES]) {
      expect(new Set(table.map((r) => r.code)).size).toBe(table.length);
      expect(table.every((r) => bilingual(r.text))).toBe(true);
    }
    expect(CONCEPTS.every((c) => bilingual(c.term) && bilingual(c.text))).toBe(true);
  });
  it("updates are sorted by date and link to https sources", () => {
    const dates = UPDATES.map((u) => u.date);
    expect([...dates].sort()).toEqual(dates);
    for (const u of UPDATES) {
      expect(u.source.url.startsWith("https://")).toBe(true);
      expect(bilingual(u.title) && bilingual(u.impact)).toBe(true);
    }
  });
  it("glossary is alphabetical and unique", () => {
    const terms = GLOSSARY.map((g) => g.term.toLowerCase());
    expect([...terms].sort()).toEqual(terms);
    expect(new Set(terms).size).toBe(terms.length);
  });
  it("every glossary entry is bilingual and has a known category", () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(250);
    for (const g of GLOSSARY) {
      expect(GLOSSARY_CATEGORIES).toContain(g.cat);
      expect(g.def.en.length).toBeGreaterThan(40);
      expect(g.def.es.length).toBeGreaterThan(40);
    }
  });
  it("every quiz answer points to an existing option", () => {
    for (const q of QUIZ) {
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      expect(bilingual(q.q) && bilingual(q.why)).toBe(true);
    }
  });
  it("the quiz bank has at least 100 distinct, bilingual questions", () => {
    expect(QUIZ.length).toBeGreaterThanOrEqual(100);
    expect(new Set(QUIZ.map((q) => q.q.en)).size).toBe(QUIZ.length);
    expect(new Set(QUIZ.map((q) => q.q.es)).size).toBe(QUIZ.length);
    for (const q of QUIZ) expect(q.options.every(bilingual)).toBe(true);
  });
  it("UI strings exist in both languages with the same keys", () => {
    expect(Object.keys(STRINGS.es).sort()).toEqual(Object.keys(STRINGS.en).sort());
  });
});
