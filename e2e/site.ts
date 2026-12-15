export const pages = [
  { path: "/pt/", lang: "pt-PT" },
  { path: "/en/", lang: "en-GB" },
  { path: "/pt/services", lang: "pt-PT" },
  { path: "/en/services", lang: "en-GB" },
  { path: "/pt/privacy", lang: "pt-PT" },
  { path: "/en/privacy", lang: "en-GB" },
];

// The legal texts: every page but the homes.
export const texts = pages.filter(({ path }) => path !== "/pt/" && path !== "/en/");
