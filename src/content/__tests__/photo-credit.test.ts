import { describe, expect, it } from "vitest";
import { launchEvent, resolved } from "../facts";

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
