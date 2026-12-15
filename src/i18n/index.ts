import { en } from "./en";
import { pt } from "./pt";

export type Lang = "pt" | "en";

export const langs: readonly Lang[] = ["pt", "en"];

export const htmlLang = { pt: "pt-PT", en: "en-GB" } satisfies Record<Lang, string>;

export const words = { pt, en } satisfies Record<Lang, typeof pt>;

export const formatDate = (lang: Lang, date: Date) =>
  new Intl.DateTimeFormat(htmlLang[lang], { dateStyle: "long", timeZone: "UTC" }).format(date);

// A page's address after its language: "" for the home, "services" for /pt/services. Pages serves
// a built `services.html` without its extension.
export const restOf = (lang: Lang, pathname: string) =>
  pathname.slice(`/${lang}/`.length).replace(/\.html$/, "");

// The four legal texts, by slug and the word that names them, in the order the home and the footer
// list them.
export const legalTexts = [
  { slug: "terms", name: "terms" },
  { slug: "privacy", name: "privacy" },
  { slug: "data-processing-agreement", name: "dataProcessingAgreement" },
  { slug: "services", name: "services" },
] as const satisfies readonly { slug: string; name: keyof typeof pt }[];
