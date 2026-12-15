import type { pt } from "./pt";

export const en: typeof pt = {
  home: "lume, home",
  language: "Language",
  lastUpdated: (date: string) => `Last updated ${date}`,
  translation:
    "This is a translation; where it differs from the Portuguese text, the Portuguese text prevails.",
};
