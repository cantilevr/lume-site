import { describe, expect, it } from "vitest";
import { languageFor, onRequest } from "../functions/index";

describe("the root's language", () => {
  it.each([
    ["no header", null, "pt"],
    ["an empty header", "", "pt"],
    ["English", "en", "en"],
    ["English in a region", "en-US", "en"],
    ["Portuguese in another region", "pt-BR", "pt"],
    ["the higher q, whatever the order", "en-US;q=0.8,pt;q=0.9", "pt"],
    ["English first by q", "pt;q=0.5,en-GB;q=0.7", "en"],
    ["the first of equal q", "en;q=0.8,pt;q=0.8", "en"],
    ["the first language it serves", "fr-FR,de;q=0.9,en;q=0.8,pt;q=0.7", "en"],
    ["neither language", "fr", "pt"],
    ["a refused language", "en;q=0,fr", "pt"],
    ["a wildcard", "*", "pt"],
    ["a malformed header", ";;,=q,en;q=abc", "pt"],
  ])("is right for %s", (_, header, lang) => {
    expect(languageFor(header)).toBe(lang);
  });
});

describe("the root", () => {
  it("redirects 302, varies by Accept-Language and is never cached", () => {
    const request = new Request("https://lumeserve.com/", {
      headers: { "Accept-Language": "en-GB" },
    });

    const response = onRequest({ request });

    expect(response.status).toBe(302);
    expect(Object.fromEntries(response.headers)).toEqual({
      location: "/en/",
      vary: "Accept-Language",
      "cache-control": "private, no-store",
    });
  });
});
