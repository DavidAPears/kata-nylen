import { describe, expect, it } from "vitest";
import { launchEvent, person, resolved } from "../facts";
import { sv } from "../sv";
import { en } from "../en";

/**
 * Karin Boo took the launch photograph. She is a real person doing paid work,
 * and a credit that names her without letting anyone find her is only half a
 * credit, so the name links to her own site.
 *
 * This guards the pair: a credit with no link is allowed (that is the state we
 * shipped in for six weeks), but a link that has drifted off her domain, or a
 * URL left behind when the credit changes, is not.
 */
describe("the launch photograph's credit", () => {
  it("names Karin Boo", () => {
    expect(resolved(launchEvent.photo.credit)).toBe("Karin Boo");
  });

  it("links to the photographer's own site, over https", () => {
    const url = resolved(launchEvent.photo.creditUrl);
    expect(url).toBeTruthy();
    const { protocol, hostname } = new URL(url as string);
    expect(protocol).toBe("https:");
    expect(hostname.endsWith("karinboo.se")).toBe(true);
  });

  it("never carries a link without a name to attach it to", () => {
    if (resolved(launchEvent.photo.creditUrl)) {
      expect(resolved(launchEvent.photo.credit)).toBeTruthy();
    }
  });
});

describe("the colour portrait", () => {
  it("credits Karin Boo, who took it, and links to her", () => {
    const portrait = resolved(person.portrait);
    expect(portrait?.credit).toBe("Karin Boo");
    expect(portrait?.creditUrl).toBe("https://www.karinboo.se");
  });
});

/**
 * The monochrome portrait is a DIFFERENT photograph from a different session:
 * black studio, different clothes, different pose. David confirmed the colour
 * portrait is Karin's and said nothing about this one.
 *
 * So this test asserts an absence on purpose. If someone adds a credit here
 * by pattern-matching on the other portrait, it fails, and whoever removes
 * the failure has to go and find out who actually took it.
 */
describe("the monochrome portrait", () => {
  it("carries no credit, because nobody has named its photographer", () => {
    const mono = resolved(person.portraitMono) as { credit?: string } | undefined;
    expect(mono?.credit).toBeUndefined();
  });
});

describe("the credit label", () => {
  it("exists in both languages, as one shared string", () => {
    expect(sv.photoCreditLabel).toBe("Foto");
    expect(en.photoCreditLabel).toBe("Photo");
  });
});
