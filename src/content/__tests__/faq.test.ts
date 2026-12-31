import { describe, expect, it } from "vitest";
import { sv } from "../sv";
import { en } from "../en";

const LOCALES = { sv, en } as const;

describe("the speaking FAQ", () => {
  it("asks and answers the same questions in both languages", () => {
    expect(sv.speaking.faq.items.map((i) => i.id)).toEqual(
      en.speaking.faq.items.map((i) => i.id),
    );
  });

  it("answers the two questions a UK organiser has", () => {
    // Without these the English push has no point: an organiser cannot tell
    // from the rest of the site that she works in English or that she travels.
    const ids = en.speaking.faq.items.map((i) => i.id);
    expect(ids).toContain("english");
    expect(ids).toContain("travel");
  });

  for (const [name, content] of Object.entries(LOCALES)) {
    describe(name, () => {
      it("ends every question with a question mark", () => {
        for (const item of content.speaking.faq.items) {
          expect(item.question.endsWith("?"), item.id).toBe(true);
        }
      });

      it("answers in whole sentences, long enough to be an answer", () => {
        for (const item of content.speaking.faq.items) {
          expect(item.answer.length, `${item.id} too short`).toBeGreaterThan(40);
          expect(item.answer.endsWith("."), `${item.id} not a sentence`).toBe(true);
        }
      });

      /*
        The guard that matters.

        Nobody has told us Kata's fees, her notice period or her availability,
        and an FAQ is exactly the place a plausible-sounding invention would
        slip in and then be quoted back by an assistant as fact. If one of
        these is genuinely answerable, get the answer from Kata first, then
        change this test deliberately.
      */
      it("never answers a question nobody has given us the answer to", () => {
        const forbidden = [
          /\b\d+\s*(kr|sek|£|\$|euro?)\b/i,
          /\bfee\b|\bprice\b|\bcost[s]? \d/i,
          /\barvode\b|\bpris\b/i,
          /\bweeks[’']? notice\b|\bveckors varsel\b/i,
          /\bavailab(le|ility) (in|from) \w+ \d{4}\b/i,
        ];
        for (const item of content.speaking.faq.items) {
          const text = `${item.question} ${item.answer}`;
          for (const pattern of forbidden) {
            expect(pattern.test(text), `${item.id}: "${text}"`).toBe(false);
          }
        }
      });
    });
  }
});
