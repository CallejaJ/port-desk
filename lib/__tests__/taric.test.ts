import { HS_SECTIONS, parseTaric, taricUrl, toTen } from "../taric";

describe("TARIC parser", () => {
  it("splits a 10-digit code into five levels", () => {
    const r = parseTaric("8471 30 00 00");
    expect(r.ok).toBe(true);
    expect(r.parts.map((p) => p.digits)).toEqual(["84", "8471", "847130", "84713000", "8471300000"]);
    expect(r.section?.roman).toBe("XVI");
  });
  it("accepts dots and partial codes", () => {
    const r = parseTaric("0901.21");
    expect(r.ok).toBe(true);
    expect(r.parts.at(-1)?.level).toBe("hs");
    expect(r.section?.roman).toBe("II");
  });
  it.each([
    ["", "empty"],
    ["84A1", "nonDigits"],
    ["847", "badLength"],
    ["7700", "reservedChapter"],
    ["0000", "badChapter"],
  ])("rejects %p with %s", (code, error) => {
    expect(parseTaric(code).error).toBe(error);
  });
  it("accepts CN special chapters 98-99 without an HS section", () => {
    const r = parseTaric("9905");
    expect(r.ok).toBe(true);
    expect(r.section).toBeUndefined();
  });
  it("covers chapters 1 to 97 with 21 sections and no gaps", () => {
    expect(HS_SECTIONS).toHaveLength(21);
    for (let i = 1; i < HS_SECTIONS.length; i++) expect(HS_SECTIONS[i].from).toBe(HS_SECTIONS[i - 1].to + 1);
    expect(HS_SECTIONS[0].from).toBe(1);
    expect(HS_SECTIONS.at(-1)?.to).toBe(97);
  });
  it("builds the EU TARIC link with 10 digits", () => {
    expect(toTen("8471")).toBe("8471000000");
    expect(taricUrl("8471", "es")).toContain("Taric=8471000000");
  });
});
