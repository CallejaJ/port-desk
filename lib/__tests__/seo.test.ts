import { existsSync } from "node:fs";
import { LANG_PATHS, SEO, localizedMetadata } from "../seo";

describe("localizedMetadata", () => {
  it.each(["en", "es"] as const)("gives %s its own canonical, texts and preview image", (lang) => {
    const m = localizedMetadata(lang);
    expect(m.alternates?.canonical).toBe(LANG_PATHS[lang]);
    expect(m.openGraph).toMatchObject({ url: LANG_PATHS[lang], title: SEO[lang].title, description: SEO[lang].description, locale: SEO[lang].locale });
    expect(m.twitter).toMatchObject({ title: SEO[lang].title, images: [SEO[lang].image] });
    expect(existsSync(`public${SEO[lang].image}`)).toBe(true);
  });

  it("does not share texts or images between languages", () => {
    expect(SEO.es.title).not.toBe(SEO.en.title);
    expect(SEO.es.description).not.toBe(SEO.en.description);
    expect(SEO.es.image).not.toBe(SEO.en.image);
  });
});
