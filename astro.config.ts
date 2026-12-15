import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://lumeserve.com",
  output: "static",
  build: { inlineStylesheets: "never" },
});
