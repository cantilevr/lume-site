import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { fillProvider } from "./src/content/provider";
import { wrapTables } from "./src/content/tables";

export default defineConfig({
  site: "https://lumeserve.com",
  output: "static",
  build: { format: "preserve", inlineStylesheets: "never" },
  markdown: { processor: unified({ remarkPlugins: [fillProvider], rehypePlugins: [wrapTables] }) },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "pt", locales: { pt: "pt", en: "en" } },
      // Each home is its language's folder, /pt/, which the sitemap would write without its slash.
      serialize: (item) => {
        const home = (url: string) => url.replace(/\/(pt|en)$/, "/$1/");
        return {
          ...item,
          url: home(item.url),
          links: item.links?.map((link) => ({ ...link, url: home(link.url) })),
        };
      },
    }),
  ],
});
