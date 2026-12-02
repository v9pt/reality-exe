import { describe, expect, it } from "vitest";
import { socialRedirects } from "./socials";

describe("social redirects", () => {
  const redirects = socialRedirects();

  it.each([
    ["/github", "https://github.com/v9pt"],
    ["/gh", "https://github.com/v9pt"],
    ["/linkedin", "https://www.linkedin.com/in/kaunzaifa"],
    ["/in", "https://www.linkedin.com/in/kaunzaifa"],
    ["/leetcode", "https://leetcode.com/u/v9pt/"],
    ["/lc", "https://leetcode.com/u/v9pt/"],
    ["/instagram", "https://www.instagram.com/v9pt/"],
    ["/ig", "https://www.instagram.com/v9pt/"],
    ["/insta", "https://www.instagram.com/v9pt/"],
  ])("sends %s to %s", (source, destination) => {
    expect(redirects.find((r) => r.source === source)?.destination).toBe(destination);
  });

  it("only points at web profiles, never the email address or a local file", () => {
    for (const r of redirects) expect(r.destination).toMatch(/^https:\/\//);
  });

  it("never claims the same path twice", () => {
    const sources = redirects.map((r) => r.source);
    expect(new Set(sources).size).toBe(sources.length);
  });

  it("stays temporary so a changed handle reaches past visitors", () => {
    expect(redirects.every((r) => r.permanent === false)).toBe(true);
  });
});
