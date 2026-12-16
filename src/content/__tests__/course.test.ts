import { describe, it, expect } from "vitest";
import { course, isCoursePromoted } from "@/content/facts";
import { sv } from "../sv";
import { en } from "../en";

/**
 * The spring course announcement.
 *
 * Two ways this goes wrong: it keeps advertising a course that has already
 * started, or it quotes a price that disagrees with the booking page.
 */

describe("course facts", () => {
  it("runs four sessions, in order, all in 2027", () => {
    expect(course.sessions).toHaveLength(4);
    const dates = course.sessions.map((d) => new Date(d).getTime());
    expect([...dates].sort((a, b) => a - b)).toEqual(dates);
    for (const d of course.sessions) expect(d.startsWith("2027-")).toBe(true);
  });

  it("stops promoting no later than the first session", () => {
    // A banner for a course that has already begun is worse than no banner.
    expect(new Date(course.promoteUntil).getTime()).toBeLessThanOrEqual(
      new Date(course.sessions[0]).getTime(),
    );
  });

  it("switches itself off once the date passes", () => {
    expect(isCoursePromoted(new Date("2027-01-15"))).toBe(true);
    expect(isCoursePromoted(new Date("2027-04-13T09:00:00+02:00"))).toBe(true);
    expect(isCoursePromoted(new Date("2027-04-14"))).toBe(false);
    expect(isCoursePromoted(new Date("2028-01-01"))).toBe(false);
  });
});

describe("announcement copy", () => {
  const LOCALES = [
    ["Swedish", sv],
    ["English", en],
  ] as const;

  it.each(LOCALES)("%s never quotes the fee", (_label, content) => {
    /*
      The fee lives on SHIFT's booking page, which is the one place that has
      to be right about it. Repeating it here is how the two end up
      disagreeing, and David asked for it to stay off the site.
    */
    const texts = [
      content.home.courseBar.label,
      content.home.courseTeaser.body,
      content.bookRelease.course.body,
    ];
    for (const text of texts) {
      expect(text, text.slice(0, 40)).not.toMatch(/\d[\d\s]*kr\b/i);
      expect(text, text.slice(0, 40)).not.toMatch(/\bSEK\b/);
      expect(text, text.slice(0, 40)).not.toMatch(/2\s?490/);
    }
  });

  it.each(LOCALES)("%s says when and where, which is the point", (_label, content) => {
    const bar = content.home.courseBar.label.toLowerCase();
    expect(bar).toMatch(/april/);
    expect(bar).toMatch(/maj|may/);
  });

  it("does not describe an online course as in person", () => {
    // Four sessions on Teams. "Träffa Kata" or "in person" would be wrong.
    for (const [, content] of LOCALES) {
      expect(content.home.courseBar.label).not.toMatch(/på plats|in person/i);
      expect(content.home.courseTeaser.body).not.toMatch(/på plats|in person/i);
    }
  });
});
