import { describe, expect, it } from "vitest";
import { sv } from "../sv";
import { en } from "../en";

/**
 * The two locales target different buyers ON PURPOSE, and this test exists so
 * nobody tidies that away.
 *
 * Swedish serves Swedish organisations, where Kata asked in September 2026 to
 * lead with organisational psychology and change leadership. English serves UK
 * and international organisations and universities booking her in English,
 * where the term people search is "climate psychologist".
 *
 * Both are true of her. She co-authored Klimatpsykologi (Natur & Kultur,
 * 2019) and co-founded Klimatpsykologerna. The split is about which true
 * thing leads for which reader, not about saying different things.
 *
 * A future contributor seeing the titles diverge will reasonably assume it is
 * a translation slip. It is not, and these tests say so.
 */
describe("the English titles aim at English-speaking buyers", () => {
  it("leads the home page with the term they search for", () => {
    expect(en.home.seo.title.toLowerCase()).toContain("climate psychologist");
  });

  it("spends the about and publications titles on terms, not on labels", () => {
    expect(en.about.seo.title.toLowerCase()).toContain("climate psychologist");
    expect(en.publications.seo.title.toLowerCase()).toContain("climate psychology");
    // "Publications" and "About Kata" are navigation labels. Nobody searches
    // for them, so no title should be only that again.
    expect(en.publications.seo.title).not.toBe("Publications");
    expect(en.about.seo.title).not.toBe("About Kata");
  });
});

describe("the Swedish titles keep the positioning Kata asked for", () => {
  it("does not lead the home page with climate", () => {
    expect(sv.home.seo.title.toLowerCase()).not.toContain("klimat");
  });

  it("is not a copy of the English", () => {
    expect(sv.home.seo.title).not.toBe(en.home.seo.title);
  });
});
