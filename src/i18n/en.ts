import type { pt } from "./pt";

export const en: typeof pt = {
  home: "lume, home",
  language: "Language",
  privacy: "Privacy policy",
  terms: "Terms of service",
  dataProcessingAgreement: "Data processing agreement",
  services: "List of services",
  contact: "Contact:",
  lastUpdated: (date: string) => `Last updated ${date}`,
  translation:
    "This is a translation; where it differs from the Portuguese text, the Portuguese text prevails.",
  homeLead: "Software for restaurants and wine sellers, starting in Portugal.",
  homeCellar: "Cellar: a wine seller's catalogue, shared online with buyers.",
  homeContact: "Get in touch:",
  legal: "Legal",
  notFound: "Page not found",
  goHome: "Go to lume's home",
};
