import { existsSync } from "node:fs";
import { SECTION_IDS, SECTIONS, isSectionId, parsePath, pathFor, sectionBySlug, type SectionId } from "../sections";
import { SEO, localizedMetadata, pageSeo } from "../seo";

const LANGS = ["en", "es"] as const;
const PAGES: (SectionId | undefined)[] = [undefined, ...SECTION_IDS];
const ALL = LANGS.flatMap((lang) => PAGES.map((section) => [lang, section] as const));

describe("section addresses", () => {
  it.each(ALL)("reads back the %s address of %s", (lang, section) => {
    expect(parsePath(pathFor(lang, section))).toEqual(section ? { lang, section } : { lang });
  });

  it("gives every page a different address", () => {
    expect(new Set(ALL.map(([lang, section]) => pathFor(lang, section))).size).toBe(ALL.length);
  });

  it("accepts a trailing slash and rejects unknown addresses", () => {
    expect(parsePath("/es/")).toEqual({ lang: "es" });
    expect(parsePath("/es/taric/")).toEqual({ lang: "es", section: "taric" });
    expect(parsePath("/es/glossary")).toBeNull();
    expect(parsePath("/nope")).toBeNull();
    expect(sectionBySlug("es", "glosario")).toBe("glossary");
    expect(sectionBySlug("en", "glosario")).toBeUndefined();
    expect(isSectionId("taric")).toBe(true);
    expect(isSectionId("toString")).toBe(false);
  });
});

describe("localizedMetadata", () => {
  it.each(ALL)("gives the %s page of %s its own canonical, texts and preview image", (lang, section) => {
    const m = localizedMetadata(lang, section);
    const { title, description, image } = pageSeo(lang, section);
    expect(m.alternates?.canonical).toBe(pathFor(lang, section));
    expect(m.openGraph).toMatchObject({ url: pathFor(lang, section), title, description, locale: SEO[lang].locale });
    expect(m.twitter).toMatchObject({ title, images: [image] });
    expect(description.length).toBeLessThanOrEqual(160);
    expect(existsSync(`public${image}`)).toBe(true);
  });

  it("does not repeat a title or description, and gives each section its own image", () => {
    for (const field of ["title", "description"] as const) {
      expect(new Set(ALL.map(([lang, section]) => pageSeo(lang, section)[field])).size).toBe(ALL.length);
    }
    expect(new Set(PAGES.map((section) => pageSeo("en", section).image)).size).toBe(PAGES.length);
    for (const section of PAGES) expect(pageSeo("es", section).image).toBe(pageSeo("en", section).image);
  });

  it("keeps the brand once in section titles", () => {
    for (const id of SECTION_IDS) for (const lang of LANGS) expect(SECTIONS[id][lang].title).not.toContain("PortDesk");
  });
});
